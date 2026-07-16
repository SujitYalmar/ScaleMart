const Footer = () => {
  return (
    <footer className="bg-gray-900 py-14 text-white">

      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-4">

        <div>

          <h2 className="text-3xl font-bold text-green-500">
            InstaMart
          </h2>

          <p className="mt-4 text-gray-400">
            Fresh groceries delivered at your doorstep.
          </p>

        </div>

        <div>

          <h3 className="mb-4 font-semibold">
            Company
          </h3>

          <ul className="space-y-2">

            <li>About</li>
            <li>Careers</li>
            <li>Blog</li>

          </ul>

        </div>

        <div>

          <h3 className="mb-4 font-semibold">
            Support
          </h3>

          <ul className="space-y-2">

            <li>Help</li>
            <li>Contact</li>
            <li>FAQs</li>

          </ul>

        </div>

        <div>

          <h3 className="mb-4 font-semibold">
            Download App
          </h3>

          <button className="rounded-lg bg-green-600 px-5 py-3">
            Download
          </button>

        </div>

      </div>

      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-400">
        © 2026 InstaMart. All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;