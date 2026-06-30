export interface ComposerProps {
  /** Called with the trimmed message text on send. */
  onSend?: (text: string) => void;
  /** Disable input + send (e.g. while the bot is typing). */
  disabled?: boolean;
}

export declare function Composer(props?: ComposerProps): JSX.Element;
