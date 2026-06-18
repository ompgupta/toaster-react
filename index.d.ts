import * as React from "react";

declare module "toaster-react" {
  type ToastOptions = {
    duration?: number;
    closeButton?: boolean;
  };

  type PromiseMessages = {
    loading?: string;
    success?: string;
    error?: string;
  };

  type PromiseOptions = {
    duration?: number;
  };

  export type ToasterType = {
    (text: string, options?: ToastOptions): void;

    success: (text: string, options?: ToastOptions) => void;
    error: (text: string, options?: ToastOptions) => void;
    warning: (text: string, options?: ToastOptions) => void;

    dismiss: () => void;

    promise: (
      promise: Promise<any> | (() => Promise<any>),
      message?: PromiseMessages,
      options?: PromiseOptions
    ) => void;
  };

  export const ToasterProvider: React.FC<{
    children: React.ReactNode;
    position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
    dark?: boolean;
  }>;

  export function useToaster(): ToasterType;
}