import React from "react";

const PushButton = ({ primaryclr, text, icon, border }) => {
  return (
    <div
      style={{
        width: "30%",
        backgroundColor: primaryclr,
        position: "relative",
      }}
      className="p-2 rounded-md flex justify-between items-center"
    >
      <p style={{ fontSize: "0.75rem" }}>{text}</p>
      <div
        style={{
          position: "absolute",
          content: "",
          height: "100%",
          top: 0,
          right: "30%",
          width: "1px",
          background: border,
        }}
        className="bg-black"
      ></div>
      <img src={icon}></img>
    </div>
  );
};

export default PushButton;
