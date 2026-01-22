import { motion } from "framer-motion";

export default function App() {
  return (
    <div className="font-sans text-gray-900 bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-blue-600 text-white py-6 px-10 flex justify-between items-center">
        <h1 className="text-2xl font-bold">IOGRAPHICS</h1>
        <p className="italic">"Good design is good business"</p>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between p-10 bg-gradient-to-r from-blue-100 to-blue-200">
        <div className="max-w-lg">
          <h2 className="text-4xl font-bold mb-4">Creative Graphic Design & Web Solutions</h2>
          <p className="mb-6">
            We bring your brand to life. Websites, logos, branding, and all design services for businesses.
          </p>
          <button className="bg-blue-600 text-white py-2 px-6 rounded hover:bg-blue-700">
            Request Quote
          </button>
        </div>
        <img
          src="https://images.unsplash.com/photo-1581092795363-1991672e3e6e?auto=format&fit=crop&w=600&q=80"
          alt="Graphic design"
          className="w-full md:w-1/2 rounded shadow-lg mt-6 md:mt-0"
        />
      </section>

      {/* Services */}
      <section className="p-10">
        <h3 className="text-3xl font-bold mb-6">Our Services</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded shadow">
            <h4 className="font-bold text-xl mb-2">Graphic Design</h4>
            <p>Logos, posters, banners, social media graphics, and more.</p>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded shadow">
            <h4 className="font-bold text-xl mb-2">Website Creation</h4>
            <p>Modern, responsive, and editable websites for your business.</p>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded shadow">
            <h4 className="font-bold text-xl mb-2">Branding</h4>
            <p>Business cards, banners, promotional materials, and identity design.</p>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="p-10 bg-gray-100">
        <h3 className="text-3xl font-bold mb-6">What Clients Say</h3>
        <div className="space-y-4">
          <motion.div whileHover={{ scale: 1.02 }} className="p-4 bg-white rounded shadow">
            <p>"IOGRAPHICS transformed our branding. Highly recommended!"</p>
            <span className="font-bold">- Client A</span>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} className="p-4 bg-white rounded shadow">
            <p>"Amazing website design services. Very professional."</p>
            <span className="font-bold">- Client B</span>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 text-white p-6 text-center">
        <p>IOGRAPHICS &copy; 2026 | Contact: 081 643 2678 | Instagram: @iographics_</p>
      </footer>
    </div>
  );
}
