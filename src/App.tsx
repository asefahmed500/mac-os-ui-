import React, { useState } from 'react';
import { MenuBar } from './components/os/MenuBar';
import { Desktop } from './components/os/Desktop';
import { Dock } from './components/os/Dock';
import { Finder } from './apps/Finder';
import { TextEdit } from './apps/TextEdit';
import { Terminal } from './apps/Terminal';
import { Calculator } from './apps/Calculator';
import { Safari } from './apps/Safari';
import { Settings } from './apps/Settings';
import { Notes } from './apps/Notes';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  if (!loggedIn) {
    return (
      <div id="login">
        <div className="lg-box">
          <i className="fa-solid fa-user-circle login-user-icon"></i>
          <h2 className="login-user-name">Guest User</h2>
          <input
            type="password"
            className="lg-inp"
            placeholder="Enter Password"
            onKeyDown={(e) => {
              if (e.key === 'Enter') setLoggedIn(true);
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <>
      <MenuBar />
      <Desktop />

      {/* Absolute Positioned Apps */}
      <Finder />
      <Notes />
      <Safari />
      <TextEdit />
      <Terminal />
      <Calculator />
      <Settings />

      <Dock />
    </>
  );
}

export default App;
