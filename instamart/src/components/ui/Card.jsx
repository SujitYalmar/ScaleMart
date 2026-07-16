const Card = ({ children, className = "" }) => {
  return (
    <div
      className={`rounded-2xl bg-white p-5 shadow transition hover:shadow-lg ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;2222