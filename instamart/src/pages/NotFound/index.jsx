import MainLayout from "../../components/layout/MainLayout";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <MainLayout>
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-7xl font-bold text-red-500">404</h1>
        <p className="mt-4 text-xl">Page Not Found</p>

        <Link
          to="/"
          className="mt-6 rounded-lg bg-green-600 px-6 py-3 text-white hover:bg-green-700"
        >
          Go Home
        </Link>
      </div>
    </MainLayout>
  );
};

export default NotFound;