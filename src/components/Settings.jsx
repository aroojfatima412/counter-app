import { useState } from "react";
import "./Settings.css";

function Settings({ darkMode, setDarkMode }) {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="settings">
      <button onClick={() => setShowInfo(!showInfo)}>
        {showInfo ? "Hide Information" : "Show Information"}
      </button>

      {showInfo && (
        <p>
          A Little About Me ✨
          <br />
          <br />
          I am a creative, ambitious, and passionate girl who loves
          learning new things. <br />
           I believe in myself, dream big, and always try to
          become a better version of myself. <br />
           My journey is full of dreams,
          creativity, and endless possibilities. 💗.
        </p>
      )}

      <br />
      <br />

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  );
}

export default Settings;
