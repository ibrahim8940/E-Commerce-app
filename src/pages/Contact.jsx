import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <section className="bg-linear-to-r from-[#0f0c29] via-[#302b63] to-[#24243e] text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            Contact <span className="text-red-500">Online Shop</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-300">
            Have questions, feedback, or need help? We’re here to assist you
            anytime.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="max-w-7xl mx-auto py-16 px-15 ">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
              <p className="text-gray-600">
                Reach out to us via email, phone, or visit our office. Our
                support team is always ready to help.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <MapPin className="text-red-500" />
                <span className="text-gray-700">Karachi, Pakistan</span>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="text-red-500" />
                <span className="text-gray-700">+92 300 1234567</span>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="text-red-500" />
                <span className="text-gray-700">support@zaptro.com</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-semibold mb-6">Send us a message</h3>

            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Write your message..."
                  className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="
                  w-full
                  flex items-center justify-center gap-2
                  bg-linear-to-r from-red-500 to-purple-500
                  text-white
                  py-3 rounded-md
                  font-semibold
                  hover:opacity-90 transition
                "
              >
                <Send size={18} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="rounded-xl overflow-hidden shadow-lg">
          <iframe
            title="Zaptro Location"
            src="https://www.google.com/maps?q=Karachi%20Pakistan&output=embed"
            className="w-full h-88 border-0"
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Contact;
