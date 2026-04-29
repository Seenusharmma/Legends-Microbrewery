"use client";

import { useState } from "react";
import TopNav from "./components/TopNav";
import HeroSection from "./components/HeroSection";
import GuestCredentials from "./components/GuestCredentials";
import RatingGrid from "./components/RatingGrid";
import FeedbackSection from "./components/FeedbackSection";
import SubmitButton from "./components/SubmitButton";
import SuccessModal from "./components/SuccessModal";
import BottomNav from "./components/BottomNav";
import Footer from "./components/Footer";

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

  const handleSubmit = () => {
    setShowModal(true);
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
      <div className="bg-background text-on-background font-body-md min-h-screen pb-32">
        <TopNav />
        <HeroSection />
        <main className="relative z-20 -mt-10 px-6 space-y-6">
          <GuestCredentials
            name={formData.name}
            phone={formData.phone}
            partySize={formData.partySize}
            tableNumber={formData.tableNumber}
            onChange={handleInputChange}
          />
          <RatingGrid
            ratings={ratingCategories}
            values={ratings}
            onChange={handleRatingChange}
          />
          <FeedbackSection
            value={formData.feedback}
            onChange={(value) => handleInputChange("feedback", value)}
          />
          <SubmitButton onSubmit={handleSubmit} />
        </main>
        <SuccessModal isOpen={showModal} onClose={() => setShowModal(false)} />
        <BottomNav />
        <Footer />
      </div>
    </>
  );
}
