import React from "react";
import './styles.css'
const Button = ({ text, onClick }) => {
  return (
    <button style={{padding:"10px"}} className="my-btn" onClick={onClick}>
      {text}
    </button>
  );
};

export default Button;