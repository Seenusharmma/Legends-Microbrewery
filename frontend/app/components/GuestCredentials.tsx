"use client";

import { motion } from "framer-motion";

interface GuestCredentialsProps {
  name: string;
  phone: string;
  partySize: string;
  tableNumber: string;
  onChange: (field: string, value: string) => void;
}

const InputField = ({
  field,
  label,
  type,
  placeholder,
  value,
  delay,
  onChange,
}: {
  field: string;
  label: string;
  type: string;
  placeholder: string;
  value: string;
  delay: number;
  onChange: (field: string, value: string) => void;
}) => (
  <motion.div
    className="relative"
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.4 }}
  >
    <label className="block font-label-sm text-[#D4AF37] mb-1">{label}</label>
    <motion.input
      type={type}
      value={value}
      onChange={(e) => onChange(field, e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
        }
      }}
      className="input-underline w-full py-2 text-on-surface placeholder:text-stone-600 font-body-md focus:outline-none"
      placeholder={placeholder}
      whileFocus={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
    />
  </motion.div>
);

export default function GuestCredentials({
  name,
  phone,
  partySize,
  tableNumber,
  onChange,
}: GuestCredentialsProps) {
  const fieldAnimations = [
    { field: "name", label: "NAME", type: "text", placeholder: "Lord/Lady Archibald", value: name, delay: 0.3 },
    { field: "phone", label: "MOBILE NUMBER", type: "tel", placeholder: "+44 ••• ••• •••", value: phone, delay: 0.4 },
  ];

  const gridAnimations = [
    { field: "partySize", label: "PARTY SIZE", type: "number", placeholder: "2", value: partySize, delay: 0.5 },
    { field: "tableNumber", label: "TABLE", type: "text", placeholder: "B-12", value: tableNumber, delay: 0.6 },
  ];

  return (
    <motion.div
      className="glass-panel rounded-xl p-6 shadow-burgundy"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <motion.h3
        className="font-headline-md text-xl text-[#D4AF37] mb-6"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        Guest Credentials
      </motion.h3>
      <div className="space-y-6">
        {fieldAnimations.map((field) => (
          <InputField key={field.field} {...field} onChange={onChange} />
        ))}
        <div className="grid grid-cols-2 gap-6">
          {gridAnimations.map((field) => (
            <InputField key={field.field} {...field} onChange={onChange} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
