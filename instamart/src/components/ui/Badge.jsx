const Badge = ({
  children,
  color = "green",
}) => {
  const colors = {
    green: "bg-green-600",
    red: "bg-red-500",
    blue: "bg-blue-500",
    yellow: "bg-yellow-500",
  };

  return (
    <span
      className={`${colors[color]} rounded-lg px-3 py-1 text-sm text-white`}
    >
      {children}
    </span>
  );
};

export default Badge;
