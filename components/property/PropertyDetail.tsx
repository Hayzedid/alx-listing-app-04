import { PropertyProps } from "@/interfaces/index";
import BookingSection from "./BookingSection";
import ReviewSection from "./ReviewSection";
import { useState } from "react";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({ property }) => {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock additional images for the gallery
  const additionalImages = [
    property.image,
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  ];


  return (
    <div className="container mx-auto p-6 max-w-7xl">
      {/* Header Section */}
      <div className="mb-6">
        <h1 className="text-4xl font-bold mb-2">{property.name}</h1>
        <div className="flex items-center space-x-4 text-gray-600">
          <div className="flex items-center space-x-1">
            <span className="text-yellow-500">★</span>
            <span className="font-semibold">{property.rating}</span>
          </div>
          <span>•</span>
          <span>{property.address.city}, {property.address.country}</span>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Property Details */}
        <div className="lg:col-span-2">
          {/* Image Grid */}
          <div className="grid grid-cols-4 gap-2 mb-8 h-96">
            <div className="col-span-2 row-span-2">
              <img 
                src={additionalImages[0]} 
                alt={property.name} 
                className="w-full h-full object-cover rounded-l-lg"
              />
            </div>
            <div className="col-span-1">
              <img 
                src={additionalImages[1]} 
                alt="Property view" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-1">
              <img 
                src={additionalImages[2]} 
                alt="Property view" 
                className="w-full h-full object-cover rounded-tr-lg"
              />
            </div>
            <div className="col-span-1">
              <img 
                src={additionalImages[3]} 
                alt="Property view" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-1">
              <img 
                src={additionalImages[4]} 
                alt="Property view" 
                className="w-full h-full object-cover rounded-br-lg"
              />
            </div>
          </div>

          {/* Property Info */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold">
                Hosted by {property.address.city} Host
              </h2>
              <div className="text-gray-600">
                {property.offers.bed} beds • {property.offers.shower} baths • {property.offers.occupants} guests
              </div>
            </div>
          </div>

          {/* Tabs Section */}
          <div className="mb-8">
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-8">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "overview"
                      ? "border-black text-black"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab("amenities")}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "amenities"
                      ? "border-black text-black"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  What we offer
                </button>
                <button
                  onClick={() => setActiveTab("reviews")}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "reviews"
                      ? "border-black text-black"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Reviews
                </button>
              </nav>
            </div>

            <div className="mt-6">
              {activeTab === "overview" && (
                <div>
                  <h3 className="text-xl font-semibold mb-4">About this place</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {property.description || 
                    `Welcome to ${property.name}, a stunning ${property.category[0].toLowerCase()} located in the heart of ${property.address.city}, ${property.address.country}. This exceptional property offers the perfect blend of luxury and comfort, making it an ideal choice for your next getaway. With ${property.offers.bed} beautifully appointed bedrooms and ${property.offers.shower} modern bathrooms, this space comfortably accommodates ${property.offers.occupants} guests.`}
                  </p>
                </div>
              )}

              {activeTab === "amenities" && (
                <div>
                  <h3 className="text-xl font-semibold mb-4">What this place offers</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {property.category.map((amenity, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-6 h-6 text-gray-600">
                          {/* Icon placeholder - you can add actual icons here */}
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "reviews" && (
                <ReviewSection propertyId={property.id} />
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Booking Section */}
        <div className="lg:col-span-1">
          <div className="sticky top-6">
            <BookingSection price={property.price} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
