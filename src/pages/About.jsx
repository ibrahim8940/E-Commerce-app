import { ShieldCheck, Truck, Headphones, Zap } from "lucide-react";

const features = [
  {
    icon: <Zap className="w-8 h-8 text-red-500" />,
    title: "Fast & Reliable",
    desc: "Lightning-fast performance with a smooth and secure shopping experience.",
  },
  {
    icon: <Truck className="w-8 h-8 text-red-500" />,
    title: "Quick Delivery",
    desc: "Fast nationwide delivery with real-time order tracking.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-red-500" />,
    title: "Secure Payments",
    desc: "100% secure payment methods with encrypted transactions.",
  },
  {
    icon: <Headphones className="w-8 h-8 text-red-500" />,
    title: "24/7 Support",
    desc: "Our support team is available anytime to help you.",
  },
];

const About = () => {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-linear-to-r from-[#0f0c29] via-[#302b63] to-[#24243e] text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            About <span className="text-red-500">Online Shop</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-300">
            Your trusted destination for premium electronics, unbeatable prices,
            and an exceptional online shopping experience.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
            <p className="text-gray-600 mb-4">
              Zaptro is a modern e-commerce platform built to deliver
              high-quality electronics with speed, security, and simplicity.
            </p>
            <p className="text-gray-600">
              Our mission is to make online shopping easy, affordable, and
              reliable for everyone—powered by modern technology and
              customer-first design.
            </p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-red-500/10 rounded-2xl blur-2xl" />
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
              alt="About Zaptro"
              className="relative rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose Zaptro?
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((item, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border hover:shadow-lg transition text-center"
              >
                <div className="flex justify-center mb-4">{item.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-linear-to-r from-red-500 to-purple-500 text-white py-14">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Experience Smart Shopping with Zaptro
          </h2>
          <p className="mb-6">
            Discover top electronics, exclusive deals, and seamless checkout.
          </p>
          <a
            href="/products"
            className="inline-block bg-white text-black px-6 py-3 rounded-md font-medium hover:opacity-90 transition"
          >
            Explore Products
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;
