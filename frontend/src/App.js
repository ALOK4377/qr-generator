import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

function App() {
  const [text, setText] = useState("");
  const [showQR, setShowQR] = useState(false);

  const handleGenerate = () => {
    if (text.trim() !== "") {
      setShowQR(true);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>QR Code Generator</h1>

      <input
        type="text"
        placeholder="Enter text or URL"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: "10px", width: "300px", marginRight: "10px" }}
      />
      <button onClick={handleGenerate} style={{ padding: "10px 20px" }}>
        Generate QR
      </button>

      {showQR && (
        <div style={{ marginTop: "30px" }}>
          <QRCodeCanvas value={text} size={256} />
          <p style={{ marginTop: "10px" }}>Scan this QR code</p>
        </div>
      )}
    </div>
  );
}

export default App;
