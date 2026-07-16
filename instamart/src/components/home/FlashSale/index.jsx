import Container from "../../ui/Container";
import ProductGrid from "../../product/ProductGrid";
import products from "../../../data/products";

const FlashSale = () => {
  return (
    <section className="bg-red-50 py-20">

      <Container>

        <div className="mb-10 flex items-center justify-between">

          <div>

            <h2 className="text-4xl font-bold text-red-600">
              🔥 Flash Sale
            </h2>

            <p className="mt-2 text-gray-500">
              Limited-time offers on selected products.
            </p>

          </div>

          <div className="rounded-xl bg-red-600 px-6 py-3 text-white">
            Ends In: 02 : 15 : 48
          </div>

        </div>

        <ProductGrid products={products} />

      </Container>

    </section>
  );
};

export default FlashSale;