import { useState } from "react";

const BookingSection: React.FC<{ price: number }> = ({ price }) => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  // Calculate number of nights
  const calculateNights = () => {
    if (checkIn && checkOut) {
      const startDate = new Date(checkIn);
      const endDate = new Date(checkOut);
      const timeDiff = endDate.getTime() - startDate.getTime();
      const nights = Math.ceil(timeDiff / (1000 * 3600 * 24));
      return nights > 0 ? nights : 0;
    }
    return 0;
  };

  const nights = calculateNights();
  const subtotal = price * nights;
  const serviceFee = subtotal * 0.1; // 10% service fee
  const total = subtotal + serviceFee;

  return (
    <div className="bg-white p-6 shadow-lg rounded-lg border border-gray-200">
      {/* Price Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-2xl font-bold">${price.toLocaleString()}</span>
          <span className="text-gray-600 ml-1">/ night</span>
        </div>
        <div className="flex items-center space-x-1 text-sm">
          <span className="text-yellow-500">★</span>
          <span className="font-semibold">4.9</span>
          <span className="text-gray-600">(128 reviews)</span>
        </div>
      </div>

      {/* Date Selection */}
      <div className="border border-gray-300 rounded-lg mb-4">
        <div className="grid grid-cols-2">
          <div className="p-3 border-r border-gray-300">
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              CHECK-IN
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full text-sm border-none outline-none"
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          <div className="p-3">
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              CHECKOUT
            </label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full text-sm border-none outline-none"
              min={checkIn || new Date().toISOString().split('T')[0]}
            />
          </div>
        </div>
        
        {/* Guests Selection */}
        <div className="p-3 border-t border-gray-300">
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            GUESTS
          </label>
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full text-sm border-none outline-none"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <option key={num} value={num}>
                {num} guest{num > 1 ? 's' : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Reserve Button */}
      <button className="w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 mb-4">
        Reserve
      </button>

      <p className="text-center text-gray-600 text-sm mb-4">
        You won't be charged yet
      </p>

      {/* Price Breakdown */}
      {nights > 0 && (
        <div className="space-y-3">
          <div className="flex justify-between text-gray-700">
            <span>${price.toLocaleString()} x {nights} night{nights > 1 ? 's' : ''}</span>
            <span>${subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-gray-700">
            <span>Service fee</span>
            <span>${serviceFee.toFixed(0)}</span>
          </div>
          <hr className="border-gray-200" />
          <div className="flex justify-between font-semibold text-lg">
            <span>Total</span>
            <span>${total.toLocaleString()}</span>
          </div>
        </div>
      )}

      {/* Default calculation when no dates selected */}
      {nights === 0 && (
        <div className="text-center text-gray-500 text-sm">
          <p>Select dates to see total price</p>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-gray-700">
              <span>${price.toLocaleString()} x 7 nights</span>
              <span>${(price * 7).toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-gray-700">
              <span>Service fee</span>
              <span>${(price * 7 * 0.1).toFixed(0)}</span>
            </div>
            <hr className="border-gray-200" />
            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span>${(price * 7 * 1.1).toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingSection;
