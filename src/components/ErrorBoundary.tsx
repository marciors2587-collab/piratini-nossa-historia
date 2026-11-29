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
        <div className="min-h-[60vh] flex items-center justify-center px-5 py-24 bg-[#070A09]">
          <div className="max-w-md w-full border border-[#C9A86A]/30 bg-[#0C1210] p-6 sm:p-8 space-y-4 text-center">
            <p className="text-xs font-mono tracking-widest text-[#C9A86A]">
              AVISO DE ESTABILIDADE
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#EAE6DF]">
              Não foi possível exibir esta seção no momento
            </h2>
            <p className="text-sm text-[#A2ACA6] leading-relaxed">
              Ocorreu uma falha temporária de exibição no navegador. Tente restaurar a visualização abaixo.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-medium text-[#070A09] bg-[#C9A86A] hover:bg-[#DFC28D] rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC28D]"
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
