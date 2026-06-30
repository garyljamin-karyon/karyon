export interface NavBarProps {
  /** Called with the clicked nav item label (or 'home'). */
  onNav?: (item: string) => void;
  /** Currently active nav item. */
  active?: string;
}

export declare function NavBar(props: NavBarProps): JSX.Element;
