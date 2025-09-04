import { useState } from "react";


export const CardHover = () => {

    const [position, setPosition] = useState({ x: 50, y: 50 });

    const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPosition({ x, y });
  };

  
  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative w-72 h-28 rounded-xl transition-all duration-200 bg-[#111] text-center flex items-center justify-center overflow-hidden"
    >
      {/* Gradient Border */}
      <div
        className="absolute inset-0 rounded-xl border-[2px] "
        style={{
          borderImage: `radial-gradient(circle at ${position.x}% ${position.y}%, #ff4d4d, transparent) 1`,
        }}
      ></div>

      {/* Content */}
      <span className="text-gray-200">Product design</span>
    </div>
  )
}


export default CardHover