import React from "react";
import { useNavigate } from "react-router-dom";

const StatCard = ({ label, value, icon, path }) => {
   const navigate = useNavigate();
  return (
  <div
  className="
  relative
  rounded-2xl
  p-5
  overflow-hidden

  backdrop-blur-xl
  bg-white/20

  border-4 border-white/40
  shadow-[0_8px_32px_rgba(0,0,0,0.25)]

  text-white
  transition-all duration-300
  hover:-translate-y-2
  hover:shadow-[0_15px_40px_rgba(0,0,0,0.35)]

  group
  cursor-pointer
  "
  onClick={() => path && navigate(path)}
>

      {/* soft gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50 pointer-events-none"></div>

      {/* glowing border on hover */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-white/40 transition-all duration-300"></div>

      {/* shine effect */}
      <div className="
        absolute top-0 left-[-100%]
        w-full h-full
        bg-gradient-to-r from-transparent via-white/20 to-transparent
        skew-x-12
        transition-all duration-700
        group-hover:left-[120%]
      "></div>

      {/* content */}
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <p className="text-[20px] font-bold underline opacity-100">{label}</p>
          <h3 className="text-[20px] font-bold mt-1">{value}</h3>
        </div>

        {icon && (
          <div className="text-4xl opacity-80">{icon}</div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
