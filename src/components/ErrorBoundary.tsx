import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Terjadi kendala yang tidak terduga.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('RuangTenang ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-dvh w-full bg-[#F7F8F5] flex items-center justify-center p-6">
          <div className="max-w-sm w-full bg-white border border-[#E5EAE5] rounded-3xl p-6 text-center space-y-4 shadow-sm">
            <h2 className="font-serif-display text-[22px] font-medium text-[#1B2620]">
              Ada kendala sementara
            </h2>
            <p className="text-[13px] leading-relaxed text-[#5F6D65]">
              Koneksi atau penyimpanan mengalami gangguan. Silakan muat ulang halaman untuk melanjutkan.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full h-11 rounded-2xl bg-[#315C49] text-white text-[13.5px] font-semibold"
            >
              Muat ulang RuangTenang
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
