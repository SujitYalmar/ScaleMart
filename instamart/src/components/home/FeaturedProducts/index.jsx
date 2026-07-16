import Container from "../../ui/Container";
import SectionTitle from "../../ui/SectionTitle";
import ProductGrid from "../../product/ProductGrid";
import products from "../../../data/products";

const FeaturedProducts = () => {
  return (
    <section className="py-20 bg-gray-50">
      <Container>
        <SectionTitle
          title="Featured Products"
          subtitle="Fresh products handpicked for you."
        />

        <ProductGrid products={products} />
      </Container>
    </section>
  );
};

export default FeaturedProducts;