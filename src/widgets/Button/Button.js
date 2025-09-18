import React from "react";
import styles from "./Button.module.css";

const Button = ({ buttonname, righticon, lefticon, onClick, type, disabled,width}) => {
  return (
    <div className={styles.button_wrapper} >
      <button 
        onClick={onClick} 
        type={type} 
        disabled={disabled}
        className={`${styles.button} ${disabled ? styles.disabled : ""}`}
          style={{
          margin: width ? "0" : "0 auto", // Center the button only if width is not provided
          width: width || "auto",  // Use the provided width or auto if not provided
        }}
      >
        {righticon && <span className={styles.righticon}>{righticon}</span>}
        {buttonname}
        {lefticon && <span className={styles.lefticon}>{lefticon}</span>} 
      </button>
    </div>
  );
};

export default Button;