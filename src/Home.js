import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [videoId, setVideoId] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (videoId.trim()) {
      navigate(`/${videoId.trim()}`);
    }
  };

  return (
    <div style={{ textAlign: "center", paddingTop: "50px" }}>
      <h1>YouTube PiP SPA</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter YouTube Video ID"
          value={videoId}
          onChange={(e) => setVideoId(e.target.value)}
          style={{ padding: "10px", width: "300px" }}
        />
        <button
          type="submit"
          style={{ padding: "10px 20px", marginLeft: "10px" }}
        >
          Watch
        </button>
      </form>
    </div>
  );
}
