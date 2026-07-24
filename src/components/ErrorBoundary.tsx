import React, { useState, useEffect, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

export function ErrorBoundary({ children }: Props) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const errorHandler = (event: ErrorEvent) => {
      console.error('Captured window error:', event.error);
      setHasError(true);
    };

    const rejectionHandler = (event: PromiseRejectionEvent) => {
      console.error('Captured unhandled promise rejection:', event.reason);
      setHasError(true);
    };

    window.addEventListener('error', errorHandler);
    window.addEventListener('unhandledrejection', rejectionHandler);

    return () => {
      window.removeEventListener('error', errorHandler);
      window.removeEventListener('unhandledrejection', rejectionHandler);
    };
  }, []);

  if (hasError) {
    return (
      <div className="min-h-screen bg-[#0b0f1a] text-[#eaeef2] flex flex-col items-center justify-center p-6 text-center dir-rtl">
        <div className="bg-[#141c2b] border border-[#283141] rounded-3xl p-8 max-w-md w-full shadow-2xl">
          <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4 text-amber-400">
            <AlertTriangle className="w-8 h-8" />
          </div>
          
          <h1 className="text-xl font-bold text-[#eaeef2] mb-2">
            حدث خطأ غير متوقع في الصفحة
          </h1>
          <p className="text-sm text-[#a0b6d9] mb-6 leading-relaxed">
            حدثت مشكلة مؤقتة في عرض البيانات. يرجى الضغط على زر التحديث أدناه لإعادة تشغيل الموقع بشكل طبيعي.
          </p>

          <button
            onClick={() => window.location.reload()}
            className="w-full py-3 px-6 rounded-2xl bg-[#0072ff] hover:bg-[#0052cc] text-white font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg blue-glow"
          >
            <RefreshCw className="w-4 h-4" />
            <span>إعادة تحميل الموقع</span>
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
