"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import TopNav from "./components/TopNav";
import HeroSection from "./components/HeroSection";
import GuestCredentials from "./components/GuestCredentials";
import RatingGrid from "./components/RatingGrid";
import FeedbackSection from "./components/FeedbackSection";
import SubmitButton from "./components/SubmitButton";
import SuccessModal from "./components/SuccessModal";
import Footer from "./components/Footer";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    partySize: "",
    tableNumber: "",
    feedback: "",
  });

  const [ratings, setRatings] = useState({
    foodQuality: 0,
    drinkQuality: 0,
    serviceQuality: 0,
    employeesBehavior: 0,
    comfortAmbience: 0,
  });

  const [showModal, setShowModal] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleRatingChange = (key: string, rating: number) => {
    setRatings((prev) => ({ ...prev, [key]: rating }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowModal(true);
    setFormData({
      name: "",
      phone: "",
      partySize: "",
      tableNumber: "",
      feedback: "",
    });
    setRatings({
      foodQuality: 0,
      drinkQuality: 0,
      serviceQuality: 0,
      employeesBehavior: 0,
      comfortAmbience: 0,
    });
  };

  const ratingCategories = [
    { key: "foodQuality", label: "FOOD QUALITY" },
    { key: "drinkQuality", label: "DRINK QUALITY" },
    { key: "serviceQuality", label: "SERVICE QUALITY" },
    { key: "employeesBehavior", label: "EMPLOYEES' BEHAVIOR" },
    { key: "comfortAmbience", label: "COMFORT & AMBIENCE" },
  ];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        rel="stylesheet"
      />
      <div className="bg-background text-on-background font-body-md min-h-screen">
        <TopNav />
        <HeroSection />
        <motion.form
          className="relative z-20 -mt-10 px-6 space-y-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          onSubmit={handleSubmit}
        >
          <motion.div variants={cardVariants}>
            <GuestCredentials
              name={formData.name}
              phone={formData.phone}
              partySize={formData.partySize}
              tableNumber={formData.tableNumber}
              onChange={handleInputChange}
            />
          </motion.div>
          <motion.div variants={cardVariants}>
            <RatingGrid
              ratings={ratingCategories}
              values={ratings}
              onChange={handleRatingChange}
            />
          </motion.div>
          <motion.div variants={cardVariants}>
            <FeedbackSection
              value={formData.feedback}
              onChange={(value) => handleInputChange("feedback", value)}
            />
          </motion.div>
          <motion.div variants={cardVariants}>
            <SubmitButton />
          </motion.div>
        </motion.form>
        <SuccessModal isOpen={showModal} onClose={() => setShowModal(false)} />
        <Footer />
      </div>
    </>
  );
}
