import type { ReactNode } from 'react';
import type {
  ApiError as ApiErrorType,
  ErrorEvent,
  ErrorExplanation as CoreErrorExplanation,
  ErrorListener,
  ErrorPolicy,
  ErrorRegistry as CoreErrorRegistry,
  ErrorRenderable as CoreErrorRenderable,
  ErrorRenderContext,
  ErrorSeverity,
} from '@trueadmin/web-core/error';

export { ApiError } from '@trueadmin/web-core/error';

export type {
  ErrorEvent,
  ErrorListener,
  ErrorPolicy,
  ErrorRenderContext,
  ErrorSeverity,
};

export type ErrorRenderable = CoreErrorRenderable<ReactNode>;

export type ErrorExplanation = CoreErrorExplanation<ReactNode>;

export type ErrorRegistry = CoreErrorRegistry<ReactNode>;

export declare const normalizeError: (error: unknown) => ApiErrorType;

export declare const errorCenter: {
  subscribe(listener: ErrorListener): () => void;
  emit(error: unknown, policy?: ErrorPolicy): void;
};
