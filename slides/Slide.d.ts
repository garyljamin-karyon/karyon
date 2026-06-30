import type { ReactNode } from 'react';

export interface SlideProps {
  /** Background CSS value (color or gradient var). */
  bg?: string;
  /** Screen label for comment/anchoring context. */
  label?: string;
  children?: ReactNode;
}

export declare function Slide(props: SlideProps): JSX.Element;
