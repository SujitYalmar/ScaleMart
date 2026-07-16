const Price = ({
  price,
  oldPrice,
}) => {
  const discount = Math.round(
    ((oldPrice - price) / oldPrice) * 100
  );

  return (
    <div>

      <div className="flex items-center gap-3">

        <span className="text-2xl font-bold text-green-600">
          ₹{price}
        </span>

        <span className="text-gray-400 line-through">
          ₹{oldPrice}
        </span>

      </div>

      <p className="text-sm text-red-500">
        Save {discount}%
      </p>

    </div>
  );
};

export default Price;