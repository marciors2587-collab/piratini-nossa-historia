export interface AppReleaseNotice {
  id: string;
  date: string;
  title: string;
  message: string;
}

export interface AppReleaseManifest {
  appName: string;
  packageName?: string;
  available: boolean;
  apkUrl: string;
  downloadFileName: string;
  version: string | null;
  releaseDate: string | null;
  fileSize: string | null;
  minAndroid: string;
  releaseNotices: AppReleaseNotice[];
}

export interface ResolvedApkState {
  status: 'preparacao' | 'available';
  appName: string;
  apkUrl: string | null;
  downloadFileName: string;
  version: string | null;
  releaseDate: string | null;
  fileSize: string | null;
  minAndroid: string;
  releaseNotices: AppReleaseNotice[];
}

export const DEFAULT_RELEASE_MANIFEST: AppReleaseManifest = {
  appName: 'Piratini — Nossa História, Nossa Cidade',
  packageName: 'com.piratini.nossahistoria',
  available: false,
  apkUrl: '/downloads/piratini-app.apk',
  downloadFileName: 'Piratini-Nossa-Historia.apk',
  version: null,
  releaseDate: null,
  fileSize: null,
  minAndroid: 'Android 8.0 ou superior',
  releaseNotices: [],
};

export function sanitizeApkUrl(rawUrl: unknown): string | null {
  if (typeof rawUrl !== 'string') {
    return null;
  }
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return null;
  }

  // Allow relative paths inside /downloads/ ending with .apk
  if (trimmed.startsWith('/downloads/') && !trimmed.includes('..') && trimmed.toLowerCase().endsWith('.apk')) {
    return trimmed;
  }

  // Allow strictly HTTPS external APK links if ever hosted on external CDN/release bucket
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' && parsed.pathname.toLowerCase().endsWith('.apk')) {
      return parsed.toString();
    }
  } catch {
    return null;
  }

  return null;
}

export function formatBytesPtBr(bytes: number): string | null {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return null;
  }
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) {
    return `${mb.toFixed(1).replace('.', ',')} MB`;
  }
  const kb = bytes / 1024;
  return `${Math.max(1, Math.round(kb))} KB`;
}

function cleanOptionalText(value: unknown): string | null {
  if (typeof value !== 'string') {
    return null;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function parseNotices(raw: unknown): AppReleaseNotice[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
    .map((item, idx) => ({
      id: cleanOptionalText(item.id) ?? `notice-${idx}`,
      date: cleanOptionalText(item.date) ?? 'Atualização',
      title: cleanOptionalText(item.title) ?? 'Aviso de versão',
      message: cleanOptionalText(item.message) ?? '',
    }))
    .filter((item) => item.message.length > 0);
}

export function normalizeManifest(raw: unknown): AppReleaseManifest {
  if (!raw || typeof raw !== 'object') {
    return DEFAULT_RELEASE_MANIFEST;
  }
  const data = raw as Record<string, unknown>;
  const safeFileName = cleanOptionalText(data.downloadFileName) ?? DEFAULT_RELEASE_MANIFEST.downloadFileName;

  return {
    appName: cleanOptionalText(data.appName) ?? DEFAULT_RELEASE_MANIFEST.appName,
    packageName: cleanOptionalText(data.packageName) ?? DEFAULT_RELEASE_MANIFEST.packageName,
    available: data.available === true,
    apkUrl: sanitizeApkUrl(data.apkUrl) ?? DEFAULT_RELEASE_MANIFEST.apkUrl,
    downloadFileName: safeFileName.toLowerCase().endsWith('.apk')
      ? safeFileName
      : `${safeFileName}.apk`,
    version: cleanOptionalText(data.version),
    releaseDate: cleanOptionalText(data.releaseDate),
    fileSize: cleanOptionalText(data.fileSize),
    minAndroid: cleanOptionalText(data.minAndroid) ?? DEFAULT_RELEASE_MANIFEST.minAndroid,
    releaseNotices: parseNotices(data.releaseNotices),
  };
}

function isDisallowedContentType(contentType: string | null): boolean {
  if (!contentType) {
    return false;
  }
  const lower = contentType.toLowerCase();
  return (
    lower.includes('text/html') ||
    lower.includes('application/xhtml') ||
    lower.includes('application/json') ||
    lower.includes('text/plain')
  );
}

export async function verifyApkBinary(
  apkUrl: string,
  fetchImpl: typeof fetch = fetch
): Promise<{ valid: boolean; detectedSize: string | null }> {
  const safeUrl = sanitizeApkUrl(apkUrl);
  if (!safeUrl) {
    return { valid: false, detectedSize: null };
  }

  let detectedSize: string | null = null;

  try {
    const headRes = await fetchImpl(safeUrl, {
      method: 'HEAD',
      cache: 'no-store',
    });

    if (!headRes.ok || isDisallowedContentType(headRes.headers.get('content-type'))) {
      return { valid: false, detectedSize: null };
    }

    const contentLengthHeader = headRes.headers.get('content-length');
    if (contentLengthHeader) {
      const parsedLength = Number(contentLengthHeader);
      if (Number.isFinite(parsedLength)) {
        if (parsedLength <= 0) {
          return { valid: false, detectedSize: null };
        }
        detectedSize = formatBytesPtBr(parsedLength);
      }
    }
  } catch {
    return { valid: false, detectedSize: null };
  }

  // Verify the first 2 bytes are the ZIP/APK signature ("PK" = 0x50 0x4B)
  // while immediately aborting so large APKs are never downloaded just to check availability.
  const controller = new AbortController();
  try {
    const rangeRes = await fetchImpl(safeUrl, {
      method: 'GET',
      headers: { Range: 'bytes=0-3' },
      cache: 'no-store',
      signal: controller.signal,
    });

    if (!rangeRes.ok || isDisallowedContentType(rangeRes.headers.get('content-type'))) {
      controller.abort();
      return { valid: false, detectedSize: null };
    }

    if (rangeRes.body && typeof rangeRes.body.getReader === 'function') {
      const reader = rangeRes.body.getReader();
      const { value } = await reader.read();
      await reader.cancel().catch(() => undefined);
      controller.abort();

      if (!value || value.length < 2 || value[0] !== 0x50 || value[1] !== 0x4b) {
        return { valid: false, detectedSize: null };
      }
      return { valid: true, detectedSize };
    }

    const buffer = await rangeRes.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    if (bytes.length < 2 || bytes[0] !== 0x50 || bytes[1] !== 0x4b) {
      return { valid: false, detectedSize: null };
    }
    return { valid: true, detectedSize };
  } catch {
    return { valid: false, detectedSize: null };
  }
}

export async function loadAppReleaseState(
  fetchImpl: typeof fetch = fetch
): Promise<ResolvedApkState> {
  let manifest = DEFAULT_RELEASE_MANIFEST;

  try {
    const res = await fetchImpl(`/downloads/app-release.json?v=${Date.now()}`, {
      cache: 'no-store',
    });
    if (res.ok && !isDisallowedContentType(res.headers.get('content-type')?.includes('json') ? null : res.headers.get('content-type'))) {
      const json: unknown = await res.json();
      manifest = normalizeManifest(json);
    }
  } catch {
    manifest = DEFAULT_RELEASE_MANIFEST;
  }

  const safeApkUrl = sanitizeApkUrl(manifest.apkUrl);
  if (!manifest.available || !safeApkUrl) {
    return {
      status: 'preparacao',
      appName: manifest.appName,
      apkUrl: null,
      downloadFileName: manifest.downloadFileName,
      version: manifest.version,
      releaseDate: manifest.releaseDate,
      fileSize: manifest.fileSize,
      minAndroid: manifest.minAndroid,
      releaseNotices: manifest.releaseNotices,
    };
  }

  const binaryCheck = await verifyApkBinary(safeApkUrl, fetchImpl);
  if (!binaryCheck.valid) {
    return {
      status: 'preparacao',
      appName: manifest.appName,
      apkUrl: null,
      downloadFileName: manifest.downloadFileName,
      version: manifest.version,
      releaseDate: manifest.releaseDate,
      fileSize: manifest.fileSize,
      minAndroid: manifest.minAndroid,
      releaseNotices: manifest.releaseNotices,
    };
  }

  return {
    status: 'available',
    appName: manifest.appName,
    apkUrl: safeApkUrl,
    downloadFileName: manifest.downloadFileName,
    version: manifest.version,
    releaseDate: manifest.releaseDate,
    fileSize: manifest.fileSize ?? binaryCheck.detectedSize,
    minAndroid: manifest.minAndroid,
    releaseNotices: manifest.releaseNotices,
  };
}
