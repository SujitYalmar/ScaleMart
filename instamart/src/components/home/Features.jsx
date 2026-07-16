import Container from "../ui/Container";
import {
  FaTruck,
  FaLeaf,
  FaLock,
  FaHeadset,
} from "react-icons/fa";

const features = [
  {
    icon: <FaTruck />,
    title: "Free Delivery",
    subtitle: "On Orders Above ₹499",
  },
  {
    icon: <FaLeaf />,
    title: "100% Fresh",
    subtitle: "Farm Fresh Products",
  },
  {
    icon: <FaLock />,
    title: "Secure Payment",
    subtitle: "Safe Online Payments",
  },
  {
    icon: <FaHeadset />,
    title: "24×7 Support",
    subtitle: "Always Here To Help",
  },
];

const Features = () => {
  return (
    <section className="py-16 bg-white">

      <Container>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {features.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border p-8 text-center transition hover:shadow-xl"
            >

              <div className="mb-4 text-5xl text-green-600">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold">
                {item.title}
              </h3>

              <p className="mt-2 text-gray-500">
                {item.subtitle}
              </p>

            </div>
          ))}

        </div>

      </Container>
    </section>
  );
};

export default Features;