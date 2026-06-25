import { Phone, Mail, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section className="bg-[#0A0A1B] py-20 px-6 text-white">
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold">Contact Us</h1>
          <p className="text-gray-400 mt-2">
            We’d love to hear from you
          </p>
        </div>

        {/* Form */}
        <div className="grid gap-6">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 rounded bg-[#111] border border-gray-700"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="p-3 rounded bg-[#111] border border-gray-700"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="p-3 rounded bg-[#111] border border-gray-700"
          />

          <button className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 p-3 rounded">
            <Send size={18} /> Send Message
          </button>
        </div>

        {/* Info */}
        <div className="mt-10 text-gray-400 space-y-2">
          <p className="flex items-center gap-2"><Phone size={16}/> +91 9876543210</p>
          <p className="flex items-center gap-2"><Mail size={16}/> support@example.com</p>
          <p className="flex items-center gap-2"><MapPin size={16}/> India</p>
        </div>

      </div>
    </section>
  );
}