import { useState, useMemo } from 'react';

// Mock data
const mockCustomer = {
  name: "Sarah Chen",
  address: {
    line1: "2847 Oakwood Drive",
    line2: "Apt 4B",
    city: "Austin",
    state: "TX",
    zip: "78704"
  },
  phone: "",
  email: "sarah.chen@email.com"
};

const mockReturn = {
  orderId: "#RT-4892",
  items: [
    { name: "Classic Fit Chino - Navy", size: "32x30", qty: 1 }
  ]
};

// Time windows
const TIME_WINDOWS = [
  { id: 'morning', label: 'Morning', time: '7am - 10am', icon: '🌅' },
  { id: 'midday', label: 'Midday', time: '10am - 1pm', icon: '☀️' },
  { id: 'afternoon', label: 'Afternoon', time: '1pm - 4pm', icon: '🌤️' },
];

// Generate next 7 days
const generateDates = () => {
  const dates = [];
  const today = new Date();

  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    dates.push({
      date,
      dayName: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : date.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNum: date.getDate(),
      month: date.toLocaleDateString('en-US', { month: 'short' }),
      fullDate: date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
      available: true, // All dates available for V1
    });
  }
  return dates;
};

export default function PickupScheduler({ isOpen, onClose }) {
  const [step, setStep] = useState('schedule'); // 'schedule' | 'confirmation'
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [address, setAddress] = useState(mockCustomer.address);
  const [phone, setPhone] = useState(mockCustomer.phone);
  const [email, setEmail] = useState(mockCustomer.email);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [errors, setErrors] = useState({});

  const dates = useMemo(() => generateDates(), []);

  const formatAddress = (addr) => {
    const parts = [addr.line1];
    if (addr.line2) parts.push(addr.line2);
    parts.push(`${addr.city}, ${addr.state} ${addr.zip}`);
    return parts;
  };

  const formatPhone = (value) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 6) return `(${numbers.slice(0, 3)}) ${numbers.slice(3)}`;
    return `(${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
  };

  const handlePhoneChange = (e) => {
    const formatted = formatPhone(e.target.value);
    setPhone(formatted);
    if (errors.phone) setErrors({ ...errors, phone: null });
  };

  const validateForm = () => {
    const newErrors = {};

    // Phone validation (required)
    const phoneDigits = phone.replace(/\D/g, '');
    if (!phoneDigits) {
      newErrors.phone = 'Phone number is required for pickup updates';
    } else if (phoneDigits.length < 10) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    // Date validation
    if (!selectedDate) {
      newErrors.date = 'Please select a pickup date';
    }

    // Time validation
    if (!selectedTime) {
      newErrors.time = 'Please select a time window';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      // Mock submission - in production this would call an API
      console.log('Scheduling pickup:', {
        address,
        phone,
        email,
        date: selectedDate,
        time: selectedTime,
      });
      setStep('confirmation');
    }
  };

  const handleClose = () => {
    // Reset state
    setStep('schedule');
    setSelectedDate(null);
    setSelectedTime(null);
    setIsEditingAddress(false);
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {step === 'schedule' ? (
          <ScheduleView
            address={address}
            setAddress={setAddress}
            isEditingAddress={isEditingAddress}
            setIsEditingAddress={setIsEditingAddress}
            phone={phone}
            handlePhoneChange={handlePhoneChange}
            email={email}
            setEmail={setEmail}
            dates={dates}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            selectedTime={selectedTime}
            setSelectedTime={setSelectedTime}
            errors={errors}
            setErrors={setErrors}
            handleSubmit={handleSubmit}
            formatAddress={formatAddress}
            mockReturn={mockReturn}
          />
        ) : (
          <ConfirmationView
            address={address}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            formatAddress={formatAddress}
            handleClose={handleClose}
            mockReturn={mockReturn}
          />
        )}
      </div>
    </div>
  );
}

function ScheduleView({
  address,
  setAddress,
  isEditingAddress,
  setIsEditingAddress,
  phone,
  handlePhoneChange,
  email,
  setEmail,
  dates,
  selectedDate,
  setSelectedDate,
  selectedTime,
  setSelectedTime,
  errors,
  setErrors,
  handleSubmit,
  formatAddress,
  mockReturn,
}) {
  return (
    <div className="p-6 sm:p-8">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-100 rounded-full mb-3">
          <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
          </svg>
        </div>
        <h2 className="text-xl font-semibold text-gray-900">Schedule Your Pickup</h2>
        <p className="text-sm text-gray-500 mt-1">
          Return {mockReturn.orderId}
        </p>
      </div>

      {/* Return Item Preview */}
      <div className="bg-gray-50 rounded-xl p-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">{mockReturn.items[0].name}</p>
            <p className="text-xs text-gray-500">Size: {mockReturn.items[0].size} · Qty: {mockReturn.items[0].qty}</p>
          </div>
        </div>
      </div>

      {/* Address Section */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-gray-700">Pickup Address</label>
          <button
            onClick={() => setIsEditingAddress(!isEditingAddress)}
            className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
          >
            {isEditingAddress ? 'Done' : 'Edit'}
          </button>
        </div>

        {isEditingAddress ? (
          <div className="space-y-3">
            <input
              type="text"
              value={address.line1}
              onChange={(e) => setAddress({ ...address, line1: e.target.value })}
              placeholder="Street address"
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
            <input
              type="text"
              value={address.line2}
              onChange={(e) => setAddress({ ...address, line2: e.target.value })}
              placeholder="Apt, suite, etc. (optional)"
              className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
            <div className="grid grid-cols-3 gap-2">
              <input
                type="text"
                value={address.city}
                onChange={(e) => setAddress({ ...address, city: e.target.value })}
                placeholder="City"
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
              <input
                type="text"
                value={address.state}
                onChange={(e) => setAddress({ ...address, state: e.target.value })}
                placeholder="State"
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
              <input
                type="text"
                value={address.zip}
                onChange={(e) => setAddress({ ...address, zip: e.target.value })}
                placeholder="ZIP"
                className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
          </div>
        ) : (
          <div className="bg-gray-50 rounded-xl p-3">
            {formatAddress(address).map((line, i) => (
              <p key={i} className={`text-sm ${i === 0 ? 'font-medium text-gray-900' : 'text-gray-600'}`}>
                {line}
              </p>
            ))}
          </div>
        )}
      </div>

      {/* Contact Section */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-700 mb-2">Contact for Updates</label>
        <div className="space-y-3">
          <div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <input
                type="tel"
                value={phone}
                onChange={handlePhoneChange}
                placeholder="(512) 555-0123"
                className={`w-full pl-10 pr-3 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent ${
                  errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200'
                }`}
              />
            </div>
            {errors.phone && (
              <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
            )}
            <p className="mt-1 text-xs text-gray-400">Required for SMS pickup updates</p>
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com (optional)"
              className="w-full pl-10 pr-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Date Selection */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-700 mb-2">Select Pickup Date</label>
        {errors.date && (
          <p className="mb-2 text-xs text-red-500">{errors.date}</p>
        )}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
          {dates.map((d, i) => (
            <button
              key={i}
              onClick={() => {
                setSelectedDate(d);
                if (errors.date) setErrors((prev) => ({ ...prev, date: null }));
              }}
              disabled={!d.available}
              className={`flex-shrink-0 w-16 py-3 rounded-xl border-2 transition-all ${
                selectedDate?.dayNum === d.dayNum
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                  : d.available
                  ? 'border-gray-100 bg-gray-50 hover:border-gray-200 hover:bg-gray-100'
                  : 'border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed'
              }`}
            >
              <p className={`text-xs font-medium ${selectedDate?.dayNum === d.dayNum ? 'text-emerald-600' : 'text-gray-500'}`}>
                {d.dayName}
              </p>
              <p className={`text-lg font-semibold ${selectedDate?.dayNum === d.dayNum ? 'text-emerald-700' : 'text-gray-900'}`}>
                {d.dayNum}
              </p>
              <p className={`text-xs ${selectedDate?.dayNum === d.dayNum ? 'text-emerald-600' : 'text-gray-400'}`}>
                {d.month}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Time Window Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Select Time Window</label>
        {errors.time && (
          <p className="mb-2 text-xs text-red-500">{errors.time}</p>
        )}
        <div className="grid grid-cols-3 gap-2">
          {TIME_WINDOWS.map((tw) => (
            <button
              key={tw.id}
              onClick={() => {
                setSelectedTime(tw);
                if (errors.time) setErrors((prev) => ({ ...prev, time: null }));
              }}
              className={`py-3 px-2 rounded-xl border-2 transition-all ${
                selectedTime?.id === tw.id
                  ? 'border-emerald-500 bg-emerald-50'
                  : 'border-gray-100 bg-gray-50 hover:border-gray-200 hover:bg-gray-100'
              }`}
            >
              <p className="text-lg mb-1">{tw.icon}</p>
              <p className={`text-sm font-medium ${selectedTime?.id === tw.id ? 'text-emerald-700' : 'text-gray-900'}`}>
                {tw.label}
              </p>
              <p className={`text-xs ${selectedTime?.id === tw.id ? 'text-emerald-600' : 'text-gray-500'}`}>
                {tw.time}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-emerald-600/20"
      >
        Schedule Pickup
      </button>

      {/* Footer note */}
      <p className="text-center text-xs text-gray-400 mt-4">
        You'll receive a confirmation text before pickup
      </p>
    </div>
  );
}

function ConfirmationView({ address, selectedDate, selectedTime, formatAddress, handleClose, mockReturn }) {
  return (
    <div className="p-6 sm:p-8 text-center">
      {/* Success Icon */}
      <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
        <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h2 className="text-xl font-semibold text-gray-900 mb-2">Pickup Scheduled!</h2>
      <p className="text-sm text-gray-500 mb-6">
        Return {mockReturn.orderId} is ready for pickup
      </p>

      {/* Summary Card */}
      <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left">
        {/* Date & Time */}
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">{selectedDate?.fullDate}</p>
            <p className="text-sm text-gray-500">{selectedTime?.time}</p>
          </div>
        </div>

        {/* Address */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            {formatAddress(address).map((line, i) => (
              <p key={i} className={`text-sm ${i === 0 ? 'font-medium text-gray-900' : 'text-gray-500'}`}>
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 mb-6 text-left">
        <div className="flex gap-3">
          <div className="w-5 h-5 flex-shrink-0 mt-0.5">
            <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-amber-800 mb-1">What to do next</p>
            <ul className="text-sm text-amber-700 space-y-1">
              <li>• Pack the item in its original packaging</li>
              <li>• Leave the package at your door during the pickup window</li>
              <li>• No label needed - our driver will handle it</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Close Button */}
      <button
        onClick={handleClose}
        className="w-full py-3.5 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-xl transition-colors"
      >
        Done
      </button>

      {/* Help link */}
      <p className="text-center text-xs text-gray-400 mt-4">
        Need to reschedule? <button className="text-emerald-600 hover:text-emerald-700 font-medium">Contact support</button>
      </p>
    </div>
  );
}
