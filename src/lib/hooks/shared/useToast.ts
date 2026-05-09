import { toast } from 'sonner';

type ToastOptions = {
  description?: string;
};

export const useToast = () => {
  return {
    success: (message: string, options?: ToastOptions) => toast.success(message, options),
    error: (message: string, options?: ToastOptions) => toast.error(message, options),
    info: (message: string, options?: ToastOptions) => toast.info(message, options),
    warning: (message: string, options?: ToastOptions) => toast.warning(message, options),
    message: (message: string, options?: ToastOptions) => toast(message, options),
    dismiss: (id?: string | number) => toast.dismiss(id),
  };
};
