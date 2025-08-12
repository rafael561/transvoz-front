'use client';

import * as React from 'react';
import { cn } from '@/lib/utils/cn';

// Simple toast implementation without external dependencies
interface ToastProps {
  title?: string;
  description?: string;
  variant?: 'default' | 'destructive';
  className?: string;
}

const toasts: Array<ToastProps & { id: string }> = [];
const listeners: Array<(toasts: Array<ToastProps & { id: string }>) => void> = [];

let toastCount = 0;

function emitChange() {
  listeners.forEach((listener) => listener(toasts));
}

export function toast({ title, description, variant = 'default' }: ToastProps) {
  const id = (++toastCount).toString();
  const toastItem = { id, title, description, variant };
  
  toasts.push(toastItem);
  emitChange();
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    const index = toasts.findIndex((t) => t.id === id);
    if (index > -1) {
      toasts.splice(index, 1);
      emitChange();
    }
  }, 5000);
  
  return {
    id,
    dismiss: () => {
      const index = toasts.findIndex((t) => t.id === id);
      if (index > -1) {
        toasts.splice(index, 1);
        emitChange();
      }
    },
  };
}

export function useToast() {
  const [toastList, setToastList] = React.useState(toasts);
  
  React.useEffect(() => {
    listeners.push(setToastList);
    return () => {
      const index = listeners.indexOf(setToastList);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    };
  }, []);
  
  return {
    toast,
    toasts: toastList,
  };
}

export function Toaster() {
  const { toasts } = useToast();
  
  if (toasts.length === 0) return null;
  
  return (
    <div className="fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            'group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all',
            toast.variant === 'destructive'
              ? 'border-destructive bg-destructive text-destructive-foreground'
              : 'border bg-background text-foreground'
          )}
        >
          <div className="grid gap-1">
            {toast.title && (
              <div className="text-sm font-semibold">{toast.title}</div>
            )}
            {toast.description && (
              <div className="text-sm opacity-90">{toast.description}</div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
