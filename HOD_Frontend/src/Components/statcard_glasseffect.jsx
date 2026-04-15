import React from "react";

const StatCard = ({ label, value, icon }) => {
  return (
    <div
      className="
      rounded-2xl p-5
      backdrop-blur-md
      bg-white/10
      border border-white/20
      text-white
      shadow-lg
      transition-all duration-300
      hover:scale-[1.03]
      hover:bg-white/20
      cursor-pointer
      "
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm opacity-80">{label}</p>
          <h3 className="text-2xl font-bold mt-1">{value}</h3>
        </div>

        {icon && (
          <div className="text-3xl opacity-80">{icon}</div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
