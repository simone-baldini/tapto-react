import "./StartOverlay.scss";

interface StartOverlayProps {
  onStart: () => void;
}

export default function StartOverlay({ onStart }: StartOverlayProps) {
  return (
    <button type="button" className="start-overlay" onClick={onStart}>
      <span className="start-overlay__title">TapTo</span>
      <span className="start-overlay__label">Tap to start</span>
    </button>
  );
}
