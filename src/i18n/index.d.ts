import type { ReactNode } from 'react';
import type { RenderableTrans, TransText, TranslateFunction } from '@trueadmin/web-core/i18n';

export type { TransText, TranslateFunction };

export type ReactRenderableTrans<TContext> = RenderableTrans<TContext, ReactNode>;

export declare const trans: (key: string, fallback?: string) => TransText;

export declare const isTransText: (value: unknown) => value is TransText;

export declare const resolveTrans: (
  value: string | TransText | undefined,
  translate: TranslateFunction,
  fallback?: string,
) => string;

export declare const resolveRenderableTrans: <TContext>(
  value: ReactRenderableTrans<TContext> | undefined,
  context: TContext,
  translate: TranslateFunction,
  fallback?: string,
) => ReactNode;
