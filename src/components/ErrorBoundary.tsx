import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(): void {
    // Intentionally suppresses raw stack traces or internal details in the public UI
  }

  private handleReset = (): void => {
    this.setState({ hasError: false });
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center px-5 py-24 bg-[#0A110C]">
          <div className="max-w-md w-full rounded-2xl border border-[#243B2C] bg-[#132018] p-6 sm:p-8 space-y-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#D4A843]">
              Aviso de Estabilidade
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#F2F4F0]">
              Não foi possível exibir esta seção no momento
            </h2>
            <p className="text-sm text-[#B5C0B8] leading-relaxed">
              Ocorreu uma falha temporária de exibição no navegador. Tente restaurar a visualização abaixo.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-[#07160E] bg-[#42D392] hover:bg-[#56DF9F] rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42D392]"
            >
              Tentar novamente
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
