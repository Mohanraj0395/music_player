import { useRef, useState, useEffect } from "react";
import { songs } from "../data/song";

function Player() {
  const audioRef = useRef(null);
  const [currentIndex, setCurrentIndex] =useState(0);
  const [isPlaying, setIsPlaying] =useState(false);
  const [progress, setProgress] =useState(0);
  const currentSong = songs[currentIndex];
  const togglePlay = () => {
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };
  const nextSong = () => {
    setCurrentIndex((prev) =>(prev + 1) % songs.length);
    setIsPlaying(true);
  };
  const prevSong = () => {
    setCurrentIndex((prev) =>(prev - 1 + songs.length) % songs.length);
    setIsPlaying(true);
  };
  const handleProgressChange = (e) => {
    const value = e.target.value;
    audioRef.current.currentTime = (value / 100) * audioRef.current.duration;
    setProgress(value);
  };
  useEffect(() => {
    const audio = audioRef.current;
    const updateProgress = () => {
      setProgress((audio.currentTime / audio.duration) * 100 || 0);
    };
    audio.addEventListener("timeupdate", updateProgress);
    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
    };
  }, []);
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play();
      }
    }
  }, [currentIndex]);
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "90px", marginTop: "100px" }}>
      <div
        style={{
          backgroundColor: "silver",
          color: "black",
          padding: "30px",
          borderRadius: "20px",
          width: "350px",
          textAlign: "center",
          boxShadow: "0 0 20px black",
        }}>
        <img
          src={currentSong.image}
          alt={currentSong.name}
          style={{
            width: "200px",
            height: "200px",
            borderRadius: "15px",
            objectFit: "cover",
            marginBottom: "20px",
          }}
        />
        <h2>{currentSong.name}</h2>
        <p style={{ color: "black" }}>{currentSong.artist}</p>
        <input
          type="range"
          value={progress}
          onChange={handleProgressChange}
          style={{ width: "100%", margin: "20px 0" }}
        />



        <audio ref={audioRef}>
          <source src={currentSong.file} type="audio/mpeg" />
        </audio>



        <div style={{ display: "flex", justifyContent: "space-around" }}>
          <button onClick={prevSong}>⏮</button>
          <button onClick={togglePlay}>{isPlaying ? "⏸" : "▶"}</button>
          <button onClick={nextSong}>⏭</button>
        </div>
      </div>
      <div
        style={{
          backgroundColor: "silver",
          color: "white",
          padding: "20px",
          borderRadius: "15px",
          width: "250px",
          height: "400px",
          overflowY: "auto",
        }}
      >
        <h3 style={{ textAlign: "center", marginBottom: "15px" }}>🎶 Playlist</h3>
        {songs.map((song, index) => (
          <div
            key={index}
            onClick={() => {
              setCurrentIndex(index);
              setIsPlaying(true);
            }}


            style={{
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "10px",
              backgroundColor: index === currentIndex ? "grey" : "slategray",
              cursor: "pointer",
            }}
          >
            <strong>{song.name}</strong>
            <br />
            <small>{song.artist}</small>
          </div>
        ))}
      </div>
    </div>
  );
}




export default Player;
