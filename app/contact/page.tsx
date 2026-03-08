"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["42 Wanderer Street", "San Francisco, CA 94107"],
    color: "text-blue-600 bg-blue-50",
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+1 (888) 926-3547", "Mon – Fri, 9am – 6pm PST"],
    color: "text-teal-600 bg-teal-50",
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["hello@wanderlust.travel", "We reply within 2 hours"],
    color: "text-purple-600 bg-purple-50",
  },
  {
    icon: Clock,
    title: "Support Hours",
    lines: ["24/7 Emergency Line", "General: Mon–Fri 9am–6pm"],
    color: "text-orange-600 bg-orange-50",
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=85')",
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/85 via-purple-900/75 to-blue-900/85" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/70 text-sm mb-6">
              <Mail className="w-4 h-4 text-teal-400" />
              Get In Touch
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-5">Contact Us</h1>
            <p className="text-lg text-white/60 max-w-xl mx-auto">
              Have a question about a package? Ready to book? Our travel experts are here to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {contactInfo.map((info, i) => {
              const Icon = info.icon;
              return (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-shadow text-center"
                >
                  <div
                    className={`w-12 h-12 rounded-xl ${info.color} flex items-center justify-center mx-auto mb-4`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 mb-2">{info.title}</h3>
                  {info.lines.map((line) => (
                    <p key={line} className="text-sm text-gray-500">
                      {line}
                    </p>
                  ))}
                </motion.div>
              );
            })}
          </div>

          {/* Form + Map */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Form */}
            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Send Us a Message</h2>
                <p className="text-sm text-gray-500 mb-7">
                  Fill out the form and we&apos;ll get back to you within 2 hours.
                </p>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Message Sent!</h3>
                    <p className="text-gray-500 text-sm">
                      Thank you for reaching out. We&apos;ll reply to{" "}
                      <span className="font-medium">{formData.email}</span> within 2 hours.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: "", email: "", phone: "", subject: "General Inquiry", message: "" });
                      }}
                      className="mt-6 text-sm text-blue-600 font-medium hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="John Smith"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm transition"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="john@example.com"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm transition"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 000-0000"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm transition"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Subject
                        </label>
                        <select
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 outline-none text-sm bg-white cursor-pointer transition"
                        >
                          <option>General Inquiry</option>
                          <option>Package Booking</option>
                          <option>Custom Itinerary</option>
                          <option>Group Travel</option>
                          <option>Support</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Tell us about your dream trip, travel dates, group size, or any special requirements..."
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm transition resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold shadow-lg hover:shadow-blue-500/30 hover:scale-[1.02] transition-all"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Sidebar Info */}
            <motion.div
              className="lg:col-span-2 space-y-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {/* FAQ Snippet */}
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Frequently Asked</h3>
                <div className="space-y-4">
                  {[
                    {
                      q: "How far in advance should I book?",
                      a: "We recommend booking 8–12 weeks ahead for peak season travel to secure availability.",
                    },
                    {
                      q: "Can I customise a package?",
                      a: "Absolutely! Every package can be tailored — dates, accommodation level, activities and more.",
                    },
                    {
                      q: "What is your cancellation policy?",
                      a: "Full refund up to 30 days before departure. 50% refund for 15–29 days. No refund within 14 days.",
                    },
                  ].map((item) => (
                    <div key={item.q}>
                      <p className="text-sm font-semibold text-gray-800 mb-1">{item.q}</p>
                      <p className="text-xs text-gray-500 leading-relaxed">{item.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Response Time */}
              <div className="bg-gradient-to-br from-blue-600 to-teal-500 rounded-2xl p-6 text-white">
                <div className="text-4xl font-extrabold mb-1">2 hrs</div>
                <div className="text-sm text-white/80 mb-4">Average response time</div>
                <p className="text-xs text-white/60 leading-relaxed">
                  Our team of 40+ travel experts is standing by to help you plan the perfect trip.
                  Reach out — we love talking travel!
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
