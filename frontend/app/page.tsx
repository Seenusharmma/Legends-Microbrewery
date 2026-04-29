"use client";

import { useState, useEffect } from "react";
import StarRating from "./components/StarRating";
import ThankYouModal from "./components/ThankYouModal";

interface FormData {
  name: string;
  phone: string;
  familyCount: string;
  tableNumber: string;
  foodDrinksRating: number;
  staffBehaviorRating: number;
  serviceQualityRating: number;
}

export default function Home() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    familyCount: "",
    tableNumber: "",
    foodDrinksRating: 0,
    staffBehaviorRating: 0,
    serviceQualityRating: 0,
  });

  const [currentDateTime, setCurrentDateTime] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setCurrentDateTime(
        now.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }) +
          " | " +
          now.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
          })
      );
    };
    updateDateTime();
    const interval = setInterval(updateDateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleChange = (field: keyof FormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <main className="min-h-screen">
      {/* Hero Header */}
      <header className="relative bg-gradient-to-br from-burgundy-deep via-burgundy to-burgundy-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-gold-light rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-4xl mx-auto px-4 pt-16 pb-20 text-center">
          {/* Decorative top ornament */}
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold/60"></div>
              <svg className="w-6 h-6 text-gold" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold/60"></div>
            </div>
          </div>

          <h1 className="font-playwrite text-4xl md:text-6xl shimmer-text mb-4">
            Legends Microbrewery
          </h1>

          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-gold/40"></div>
            <div className="w-2 h-2 rounded-full bg-gold"></div>
            <div className="w-24 h-px bg-gold/60"></div>
            <div className="w-2 h-2 rounded-full bg-gold"></div>
            <div className="w-12 h-px bg-gold/40"></div>
          </div>

          <p className="font-montserrat text-gold-light/90 text-lg max-w-lg mx-auto leading-relaxed">
            We value your feedback! Please share your experience with us.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-2.5 rounded-full border border-gold/20">
            <svg className="w-4 h-4 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
            </svg>
            <p className="font-montserrat text-sm text-gold-light/80 font-medium">
              {currentDateTime}
            </p>
          </div>
        </div>

        {/* Wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-16">
            <path d="M0 60L60 55C120 50 240 40 360 38C480 36 600 42 720 44C840 46 960 44 1080 40C1200 36 1320 30 1380 27L1440 24V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="var(--background)" />
          </svg>
        </div>
      </header>

      {/* Form Section */}
      <section className="max-w-3xl mx-auto px-4 -mt-6 pb-16 relative z-10">
        <div className="bg-white rounded-2xl shadow-2xl border border-gold/20 overflow-hidden animate-slide-up">
          {/* Card Header */}
          <div className="bg-gradient-to-r from-gold/5 via-gold/10 to-gold/5 px-8 py-5 border-b border-gold/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-burgundy/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-burgundy" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                </svg>
              </div>
              <div>
                <h2 className="font-playwrite text-lg text-burgundy">Guest Feedback Form</h2>
                <p className="font-montserrat text-xs text-gray-500">All fields are required</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-8">
            {/* Personal Info Section */}
            <div className="animate-slide-up-delay">
              <h3 className="font-montserrat text-xs font-bold uppercase tracking-widest text-gold-dark mb-4 flex items-center gap-2">
                <span className="w-8 h-px bg-gold/40"></span>
                Guest Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Name */}
                <div className="group">
                  <label className="font-montserrat text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5 block">
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gold transition-colors">
                      <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className="font-montserrat w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all bg-gray-50/50 hover:bg-white"
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="group">
                  <label className="font-montserrat text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5 block">
                    Phone Number
                  </label>
                  <div className="relative">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gold transition-colors">
                      <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                      </svg>
                    </div>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className="font-montserrat w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all bg-gray-50/50 hover:bg-white"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                {/* Family Count */}
                <div className="group">
                  <label className="font-montserrat text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5 block">
                    Party Size
                  </label>
                  <div className="relative">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gold transition-colors">
                      <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                      </svg>
                    </div>
                    <input
                      type="number"
                      required
                      min="1"
                      value={formData.familyCount}
                      onChange={(e) => handleChange("familyCount", e.target.value)}
                      className="font-montserrat w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all bg-gray-50/50 hover:bg-white"
                      placeholder="4"
                    />
                  </div>
                </div>

                {/* Table Number */}
                <div className="group">
                  <label className="font-montserrat text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5 block">
                    Table Number
                  </label>
                  <div className="relative">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gold transition-colors">
                      <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      required
                      value={formData.tableNumber}
                      onChange={(e) => handleChange("tableNumber", e.target.value)}
                      className="font-montserrat w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all bg-gray-50/50 hover:bg-white"
                      placeholder="T-12"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gold/10"></div>

            {/* Ratings Section */}
            <div className="animate-slide-up-delay-2">
              <h3 className="font-montserrat text-xs font-bold uppercase tracking-widest text-gold-dark mb-5 flex items-center gap-2">
                <span className="w-8 h-px bg-gold/40"></span>
                Rate Your Experience
              </h3>

              <div className="space-y-6 bg-gradient-to-b from-gold/5 to-transparent rounded-xl p-6 border border-gold/10">
                <StarRating
                  label="Food & Drinks"
                  value={formData.foodDrinksRating}
                  onChange={(rating) => handleChange("foodDrinksRating", rating)}
                />

                <div className="border-t border-gold/10"></div>

                <StarRating
                  label="Behavior of Staff"
                  value={formData.staffBehaviorRating}
                  onChange={(rating) => handleChange("staffBehaviorRating", rating)}
                />

                <div className="border-t border-gold/10"></div>

                <StarRating
                  label="Quality of Service"
                  value={formData.serviceQualityRating}
                  onChange={(rating) => handleChange("serviceQualityRating", rating)}
                />
              </div>
            </div>

            {/* Date & Time Badge */}
            <div className="flex items-center justify-center">
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-burgundy/5 via-burgundy/10 to-burgundy/5 px-6 py-3 rounded-xl border border-burgundy/10">
                <svg className="w-5 h-5 text-burgundy" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                </svg>
                <div>
                  <p className="font-montserrat text-xs text-gray-500 uppercase tracking-wide">Visit Date & Time</p>
                  <p className="font-montserrat text-sm font-semibold text-burgundy">{currentDateTime}</p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full group relative bg-gradient-to-r from-burgundy via-burgundy to-burgundy-dark hover:from-burgundy-dark hover:via-burgundy hover:to-burgundy text-white font-montserrat font-semibold text-base px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:-translate-y-0.5 overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-gold/0 via-gold/20 to-gold/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></span>
              <span className="relative flex items-center justify-center gap-2">
                Submit Feedback
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </span>
            </button>
          </form>
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 animate-slide-up-delay-2">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-px bg-gray-300"></div>
            <svg className="w-4 h-4 text-gold" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
            <div className="w-12 h-px bg-gray-300"></div>
          </div>
          <p className="font-montserrat text-gray-400 text-sm">
            Legends Microbrewery &copy; {new Date().getFullYear()}
          </p>
          <p className="font-montserrat text-gray-300 text-xs mt-1">Crafted with passion</p>
        </footer>
      </section>

      {/* Thank You Modal */}
      <ThankYouModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </main>
  );
}
