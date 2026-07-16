import { useState } from "react";

const QuantitySelector = () => {
  const [qty, setQty] = useState(1);

  return (
    <div className="flex items-center gap-3">

      <button
        className="h-8 w-8 rounded bg-gray-200"
        onClick={() =>
          qty > 1 && setQty(qty - 1)
        }
      >
        -
      </button>

      <span>{qty}</span>

      <button
        className="h-8 w-8 rounded bg-gray-200"
        onClick={() =>
          setQty(qty + 1)
        }
      >
        +
      </button>

    </div>
  );
};

export default QuantitySelector;