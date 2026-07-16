const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
}) => {
  const variants = {
    primary:
      "bg-green-600 hover:bg-green-700 text-white",

    secondary:
      "bg-gray-200 hover:bg-gray-300 text-black",

    danger:
      "bg-red-600 hover:bg-red-700 text-white",

      
    outline:
      "border border-green-600 text-green-600 hover:bg-green-600 hover:text-white",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-xl px-6 py-3 font-semibold transition ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;