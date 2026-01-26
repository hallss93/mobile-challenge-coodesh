import React from 'react';

type RNComponentProps = {
  children?: React.ReactNode;
} & Record<string, unknown>;

const createComponent = (displayName: string) => {
  const Component = ({ children, ...props }: RNComponentProps) =>
    React.createElement(displayName, props, children);
  Component.displayName = displayName;
  return Component;
};

class AnimatedValue {
  value: number;

  constructor(value: number) {
    this.value = value;
  }

  setValue(value: number) {
    this.value = value;
  }
}

const Animated = {
  Value: AnimatedValue,
  timing: () => ({
    start: (callback?: () => void) => callback?.(),
  }),
};

export const Text = createComponent('Text');
export const View = createComponent('View');
export const TouchableOpacity = createComponent('TouchableOpacity');
export const ActivityIndicator = createComponent('ActivityIndicator');
export const TextInput = createComponent('TextInput');
export const StyleSheet = {
  create: (styles: Record<string, unknown>) => styles,
};
export const Platform = {
  OS: 'web',
  select: (values: Record<string, unknown>) => values.web ?? values.default ?? values,
};
export { Animated };
