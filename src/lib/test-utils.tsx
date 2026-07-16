/* eslint-disable react-refresh/only-export-components */
import type { RenderOptions } from '@testing-library/react-native';
import type { ReactElement } from 'react';

import { render, userEvent } from '@testing-library/react-native';
import '@shopify/flash-list/jestSetup';

function customRender(ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) {
  return render(ui, options);
}

export function setup(ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) {
  return {
    user: userEvent.setup(),
    ...render(ui, options),
  };
}

export * from '@testing-library/react-native';
export { customRender as render };
