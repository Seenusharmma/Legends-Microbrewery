interface GuestCredentialsProps {
  name: string;
  phone: string;
  partySize: string;
  tableNumber: string;
  onChange: (field: string, value: string) => void;
}

export default function GuestCredentials({
  name,
  phone,
  partySize,
  tableNumber,
  onChange,
}: GuestCredentialsProps) {
  return (
    <div className="glass-panel rounded-xl p-6 shadow-burgundy">
      <h3 className="font-headline-md text-xl text-[#D4AF37] mb-6">
        Guest Credentials
      </h3>
      <div className="space-y-6">
        <div className="relative">
          <label className="block font-label-sm text-[#D4AF37] mb-1">
            NAME
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => onChange("name", e.target.value)}
            className="input-underline w-full py-2 text-on-surface placeholder:text-stone-600 font-body-md focus:outline-none"
            placeholder="Lord/Lady Archibald"
          />
        </div>
        <div className="relative">
          <label className="block font-label-sm text-[#D4AF37] mb-1">
            MOBILE NUMBER
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => onChange("phone", e.target.value)}
            className="input-underline w-full py-2 text-on-surface placeholder:text-stone-600 font-body-md focus:outline-none"
            placeholder="+44 ••• ••• •••"
          />
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="relative">
            <label className="block font-label-sm text-[#D4AF37] mb-1">
              PARTY SIZE
            </label>
            <input
              type="number"
              value={partySize}
              onChange={(e) => onChange("partySize", e.target.value)}
              className="input-underline w-full py-2 text-on-surface placeholder:text-stone-600 font-body-md focus:outline-none"
              placeholder="2"
            />
          </div>
          <div className="relative">
            <label className="block font-label-sm text-[#D4AF37] mb-1">
              TABLE
            </label>
            <input
              type="text"
              value={tableNumber}
              onChange={(e) => onChange("tableNumber", e.target.value)}
              className="input-underline w-full py-2 text-on-surface placeholder:text-stone-600 font-body-md focus:outline-none"
              placeholder="B-12"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
