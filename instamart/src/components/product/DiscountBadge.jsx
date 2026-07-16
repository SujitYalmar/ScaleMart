const DiscountBadge = ({ value }) => {
  return (
    <span className="rounded-lg bg-red-500 px-3 py-1 text-white">
      {value}% OFF
    </span>
  );
};

export default DiscountBadge;