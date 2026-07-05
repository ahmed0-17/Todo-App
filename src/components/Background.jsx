import { useContext } from "react";
import { themeContext } from "../context/themeContext";

export default function Background() {
  const { theme } = useContext(themeContext);

  return (
    <div
      className={`fixed inset-0 -z-50 ${
        theme === "dark" ? "bg-[#111827]" : "bg-[#f8fafc]"
      }`}
    >
      {/* Vertical Lines */}
      <div
        className={`absolute inset-0 ${
          theme === "dark"
            ? "bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px)]"
            : "bg-[linear-gradient(to_right,rgba(0,0,0,0.05)_1px,transparent_1px)]"
        } bg-[size:40px_40px]`}
      />

      {/* Horizontal Lines */}
      <div
        className={`absolute inset-0 ${
          theme === "dark"
            ? "bg-[linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]"
            : "bg-[linear-gradient(to_bottom,rgba(0,0,0,0.05)_1px,transparent_1px)]"
        } bg-[size:40px_40px]`}
      />
    </div>
  );
}