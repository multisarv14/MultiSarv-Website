import React, { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2, Info, X, XCircle } from "lucide-react";

type ToastKind = "success" | "error" | "info";
interface ToastItem { id: number; kind: ToastKind; message: string }
interface ToastApi { show: (message: string, kind?: ToastKind) => void }

const ToastContext = createContext<ToastApi>({ show: () => {} });
export const useToast = () => useContext(ToastContext);

const STYLE: Record<ToastKind, { cls: string; Icon: typeof Info }> = {
  success: { cls: "border-green-700 text-green-900", Icon: CheckCircle2 },
  error: { cls: "border-red-700 text-red-900", Icon: XCircle },
  info: { cls: "border-blue-700 text-blue-900", Icon: Info },
};

let nextId = 1;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const dismiss = useCallback((id: number) => setItems((l) => l.filter((t) => t.id !== id)), []);
  const show = useCallback((message: string, kind: ToastKind = "info") => {
    const id = nextId++;
    setItems((l) => [...l, { id, kind, message }]);
    setTimeout(() => dismiss(id), 5000);
  }, [dismiss]);

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <div aria-live="polite" role="status" className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:right-4 z-50 flex flex-col gap-2 sm:w-96 pointer-events-none">
        {items.map(({ id, kind, message }) => {
          const { cls, Icon } = STYLE[kind];
          return (
            <div key={id} className={`ds-toast pointer-events-auto flex items-start gap-3 rounded-xl border-l-4 bg-white p-4 shadow-lg ring-1 ring-slate-200 ${cls}`}>
              <Icon className="h-5 w-5 mt-0.5 shrink-0" aria-hidden="true" />
              <p className="flex-1 text-sm font-medium">{message}</p>
              <button type="button" aria-label="Dismiss notification" onClick={() => dismiss(id)} className="p-1 -m-1 rounded text-slate-700 hover:bg-slate-100">
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}
