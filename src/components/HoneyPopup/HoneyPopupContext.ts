import { createContext } from 'react';
import type { FloatingContext, ReferenceType } from '@floating-ui/react';

export interface HoneyPopupContextValue<Context, Reference extends ReferenceType> {
  context: Context | undefined;
  floatingContext: FloatingContext<Reference>;
}

// oxlint-disable-next-line typescript/no-explicit-any -- one context holds popups of every context and reference type
export const HoneyPopupContext = createContext<HoneyPopupContextValue<any, any> | undefined>(
  undefined,
);
