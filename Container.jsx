import React, { useState } from 'react';

export default function Container() {
  const [dark, setDark] = useState(true); // Defaulting to dark as per your screenshot
  const [count, setCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const toggleLike = () => {
    if (isLiked) {
      setCount(count - 1);
    } else {
      setCount(count + 1);
    }
    setIsLiked(!isLiked);
  };

  const containerStyle = {
    backgroundColor: dark ? "black" : "white",
    color: dark ? "white" : "black",
    minHeight: "100vh",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    transition: "all 0.8s ease"
  };

  const cardStyle = {
   border: "2px solid #555", 
  borderRadius: "15px",     
  padding: "20px",          
  width: "fit-content",     
  margin: "0 auto",         
  textAlign: "center",
  alignItems:"center"
  }
  return (
    <div style={containerStyle}>
      <h1 style={{ textAlign: 'center' }}>This is Task - 4</h1>
      
      <button style={{height:"50px",borderRadius:"20%",backgroundColor: dark ? "black" : "white",color:dark?"white":"black",}} onClick={() => setDark(!dark)}>
        Switch to {dark ? "light mode" : "dark mode"}
      </button>
      
      <p>You are in {dark ? "dark Mode" : "light Mode"}</p>

      <div className="card" style={cardStyle}>
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" 
          alt="React Logo" 
          style={{ width: "600px", height: "500px" }} 
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
          <svg 
            onClick={toggleLike}
            style={{ cursor: 'pointer', transition: 'fill 0.3s' }}
            xmlns="http://www.w3.org/2000/svg" 
            width="40" 
            height="40" 
            viewBox="0 0 24 24" 
            fill={isLiked ? "red" : "gray"}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>

          <button onClick={() => setCount(count + 1)} >👍Like</button>
          <button onClick={() => setCount(count - 1)} >👎Dislike</button>
        </div>

        <p style={{ fontWeight: 'bold', marginTop: '15px' }}>
          Total Like: {count}
        </p>
      </div>
    </div>
  );
}