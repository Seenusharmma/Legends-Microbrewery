"use client";

interface ThankYouModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ThankYouModal({ isOpen, onClose }: ThankYouModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-burgundy-deep/70 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header with gradient */}
        <div className="bg-gradient-to-br from-burgundy via-burgundy to-burgundy-dark px-8 pt-10 pb-16 text-center relative">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-8 w-20 h-20 bg-gold rounded-full blur-2xl"></div>
            <div className="absolute bottom-4 right-8 w-16 h-16 bg-gold-light rounded-full blur-2xl"></div>
          </div>

          {/* Checkmark Circle */}
          <div className="relative flex justify-center mb-4">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center shadow-xl ring-4 ring-gold/30">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-12 h-12 text-burgundy"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
            </div>
          </div>

          <h2 className="relative font-playwrite text-2xl text-white">
            Thank You!
          </h2>
        </div>

        {/* Modal Body */}
        <div className="px-8 pb-8 -mt-8">
          <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gold/10">
            <p className="font-montserrat text-gray-700 mb-2 leading-relaxed">
              Thanks for joining{" "}
              <span className="font-semibold text-burgundy">
                Legends Microbrewery
              </span>
            </p>
            <p className="font-montserrat text-gray-500 text-sm mb-6 leading-relaxed">
              Your feedback helps us serve you better. We look forward to your
              next visit!
            </p>

            {/* Decorative stars */}
            <div className="flex justify-center gap-1.5 mb-6">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-4 h-4 text-gold"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              ))}
            </div>

            <button
              onClick={onClose}
              className="w-full bg-gradient-to-r from-burgundy to-burgundy-dark hover:from-burgundy-dark hover:to-burgundy text-white font-montserrat font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
