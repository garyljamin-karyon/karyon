import type { ReactNode } from 'react';

export interface MessageProps {
  /** 'user' right-aligns with a gradient bubble; otherwise bot. */
  role?: 'user' | 'bot';
  children?: ReactNode;
}

export declare function Message(props: MessageProps): JSX.Element;
