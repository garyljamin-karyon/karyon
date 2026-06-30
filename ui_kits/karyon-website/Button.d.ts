import type { ReactNode } from 'react';

export interface ButtonProps {
  /** Visual style of the button. */
  variant?: 'primary' | 'green' | 'outline' | 'onDark' | 'ghostDark';
  /** Size preset. */
  size?: 'md' | 'lg';
  onClick?: () => void;
  children?: ReactNode;
}

export declare function Button(props: ButtonProps): JSX.Element;
