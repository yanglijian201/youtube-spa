import React from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function VideoPage() {
  const { videoId } = useParams();
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", paddingTop: "30px" }}>
      <h1>YouTube Video</h1>
      <iframe
        width="560"
        height="315"
        src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
      <div style={{ marginTop: "20px" }}>
        <button onClick={() => navigate("/")}>Go Back</button>
      </div>
    </div>
  );
}
