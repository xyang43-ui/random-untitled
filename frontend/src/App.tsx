import React, { useState } from 'react';
import './App.css';

const VERBS = [
  "organize", "deconstruct", "reimagine", "capture", "distort", "sequence", "translate", "mirror", "fragment", "amplify", 
  "mute", "loop", "invert", "layer", "dissolve", "bridge", "anchor", "drift", "pulse", "echo", "trace", "etch", "mold", 
  "stitch", "shatter", "warp", "tint", "carve", "fold", "unfold", "mask", "reveal", "blend", "clash", "float", "sink", 
  "scatter", "gather", "twist", "spin", "balance", "tilt", "cut", "paste", "erase", "mark", "vibrate", "still", "motion",
  "intersect", "overlap", "synchronize", "isolate", "rotate", "expand", "collapse", "saturate", "desaturate", "expose"
];

const NOUNS = [
  "a text", "a sound", "a shadow", "a memory", "a rhythm", "a void", "a color", "a texture", "a movement", "a silence", 
  "a glitch", "a pattern", "a dream", "a city", "a face", "a word", "a line", "a shape", "a breath", "a pulse", 
  "a reflection", "a fragment", "a ghost", "a mirror", "a surface", "a depth", "a limit", "a flow", "a friction", 
  "a gravity", "a time", "a space", "a light", "a dark", "a noise", "a signal", "a body", "a skin", "a bone", 
  "a liquid", "a gas", "a solid", "a weight", "a mass", "a scale", "a distance", "a proximity", "a boundary", "a portal", "a seed"
];

function App() {
  const [prompt, setPrompt] = useState<string>("Click to Generate");
  const [file, setFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState<string>("");

  const generateRandomPrompt = () => {
    const verb = VERBS[Math.floor(Math.random() * VERBS.length)];
    const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
    setPrompt(`${verb} ${noun}`);
  };

  const handleUpload = () => {
    if (!file || prompt === "Click to Generate") {
      alert("Please generate a prompt and select a file first.");
      return;
    }

    setUploadStatus("Simulating Upload...");
    
    // Simulate a network delay
    setTimeout(() => {
      setUploadStatus("Success! (Simulated for GitHub Pages)");
      console.log("File that would be uploaded:", file.name);
      console.log("Prompt associated:", prompt);
      
      // Reset after 3 seconds
      setTimeout(() => setUploadStatus(""), 3000);
    }, 1500);
  };

  return (
    <div className="container">
      {/* Section 1: RANDOM PROMPT GENERATOR */}
      <section className="section prompt-generator">
        <header>
          <h1>RANDOM PROMPT GENERATOR</h1>
          <p className="subtitle">Infinite combinations for creative exploration.</p>
        </header>

        <div className="generator-box">
          <div className="display-area">
            <h2 className="current-prompt">{prompt}</h2>
          </div>
          <button onClick={generateRandomPrompt} className="btn-generate">RANDOMIZE</button>
        </div>

        <div className="upload-box">
          <h3>CONTRIBUTE YOUR RESULT</h3>
          <p>Upload text, audio, photo, or video for this prompt.</p>
          <div className="input-group">
            <input 
              type="file" 
              onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)} 
              className="file-input"
            />
            <button onClick={handleUpload} className="btn-upload">UPLOAD TO DATABASE</button>
          </div>
          {uploadStatus && <p className="status-msg">{uploadStatus}</p>}
        </div>
      </section>

      <div className="divider"></div>

      {/* Section 2: ARCHIVE EXAMPLE */}
      <section className="section archive-example">
        <header>
          <h1>MY RANDOM PROMPT ARCHIVE</h1>
          <p className="subtitle">Curated results and personal experiments.</p>
        </header>
        
        <div className="archive-placeholder">
          <div className="placeholder-content">
            <p>Archive area reserved for future edits and uploads.</p>
            <div className="visual-hint"></div>
          </div>
        </div>
      </section>

      <footer>
        <p>© 2026 VISB PROTOTYPE - RANDOM PROMPT SYSTEM</p>
      </footer>
    </div>
  );
}

export default App;
