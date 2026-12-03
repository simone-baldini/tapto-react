import { useState } from "react";
import "./App.scss";
import Hint from "./components/Hint/Hint.tsx";
import Finger from "./components/Finger/Finger.tsx";
import StartOverlay from "./components/StartOverlay/StartOverlay.tsx";
import useTouches from "./hooks/useTouches.ts";
import useChooser from "./hooks/useChooser.ts";
import { playSound, unlockAudio } from "./lib/sounds.ts";

const palette = [
  "#9ADCFF",
  "#FFF89A",
  "#6867AC",
  "#FFB2A6",
  "#FF8AAE",
  "#B5EAEA",
  "#1572A1",
  "#D9D7F1",
];

function showIosInstallModal() {
  const shouldShowModalResponse =
    (/iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase()) ||
      (/Macintosh/i.test(window.navigator.userAgent) && window.navigator.maxTouchPoints > 1)) &&
    !localStorage.getItem("pwa_install_prompt_shown");
  localStorage.setItem("pwa_install_prompt_shown", "true");
  return shouldShowModalResponse;
}

function App() {
  const [started, setStarted] = useState(false);
  const [showHint, setShowHint] = useState(() => !localStorage.getItem("hide_hint"));
  const [showDialog, setShowDialog] = useState(showIosInstallModal);

  const { touches, handlers } = useTouches({
    onTouchStart: () => {
      playSound("tap");
      if (showHint) {
        setShowHint(false);
        localStorage.setItem("hide_hint", "true");
      }
    },
  });
  const { chosenId, countdown } = useChooser(touches);

  function start() {
    unlockAudio();
    setStarted(true);
  }

  return (
    <>
      {!started && <StartOverlay onStart={start} />}
      <div className="bg" {...handlers}>
        {showHint && <Hint />}
        {touches.map(({ id, x, y }) => (
          <Finger
            key={id}
            left={x}
            top={y}
            color={palette[id % palette.length]}
            isChoosed={id === chosenId}
            countdown={countdown}
          />
        ))}

        {showDialog && (
          <dialog>
            <p>
              Install this application on your home screen for quick, easy and offline access when
              you’re on the go. Close this modal, tap the “share” icon, and then tap on “Add to home
              screen”.
            </p>
            <button onClick={() => setShowDialog(false)}>Got it</button>
          </dialog>
        )}
      </div>
    </>
  );
}

export default App;
