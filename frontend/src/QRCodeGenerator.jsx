import React, { useState } from "react";
import QRCode from "qrcode.react";

const QRCodeGenerator = () => {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [youtube, setYoutube] = useState("");
  const [qrLink, setQrLink] = useState("");

  const handleGenerate = async () => {
    if (!name || !youtube) {
      alert("Please enter at least Name and YouTube link.");
      return;
    }

    try {
      // Send data to backend
      const response = await fetch("http://localhost:5000/api/qrcode/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, bio, youtube })
      });

      const data = await response.json();

      // QR code should point directly to the YouTube link
      setQrLink(data.youtube);

    } catch (err) {
      console.error("Error generating QR:", err);
      alert("Could not generate QR. Make sure the backend is running.");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>QR Code Generator</h2>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ margin: "5px", padding: "5px" }}
      />
      <br />
      <input
        type="text"
        placeholder="Bio"
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        style={{ margin: "5px", padding: "5px" }}
      />
      <br />
      <input
        type="text"
        placeholder="YouTube / Link"
        value={youtube}
        onChange={(e) => setYoutube(e.target.value)}
        style={{ margin: "5px", padding: "5px" }}
      />
      <br />
      <button onClick={handleGenerate} style={{ margin: "10px", padding: "10px" }}>
        Generate QR
      </button>

      <div style={{ marginTop: "20px" }}>
        {qrLink && (
          <QRCode
            value={qrLink}
            size={256}
            includeMargin={true}
          />
        )}
      </div>
    </div>
  );
};

export default QRCodeGenerator;
