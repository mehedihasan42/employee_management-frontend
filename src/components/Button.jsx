// components/Button.jsx
export default function Button({ children, color = "blue", ...props }) {
  const base = "px-4 py-2 rounded text-white transition";

  const colors = {
    blue: "bg-blue-600 hover:bg-blue-700",
    green: "bg-green-600 hover:bg-green-700",
    red: "bg-red-600 hover:bg-red-700",
  };

  return (
    <button className={`${base} ${colors[color]}`} {...props}>
      {children}
    </button>
  );
}