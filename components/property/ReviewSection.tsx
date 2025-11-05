import { useState, useEffect } from "react";
import axios from "axios";
import { ReviewProps } from "@/interfaces/index";

interface ReviewSectionProps {
  propertyId: string;
}

const ReviewSection: React.FC<ReviewSectionProps> = ({ propertyId }) => {
  const [reviews, setReviews] = useState<ReviewProps[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(`/api/properties/${propertyId}/reviews`);
        setReviews(response.data);
      } catch (error) {
        console.error("Error fetching reviews:", error);
        setError("Failed to load reviews. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    if (propertyId) {
      fetchReviews();
    }
  }, [propertyId]);

  if (loading) {
    return (
      <div className="mt-8">
        <div className="flex justify-center items-center py-10">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading reviews...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-8">
        <div className="flex justify-center items-center py-10">
          <div className="text-center">
            <p className="text-red-600 mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="mt-8">
        <div className="text-center py-10">
          <p className="text-gray-600">No reviews available for this property.</p>
        </div>
      </div>
    );
  }

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`text-sm ${
          index < rating ? "text-yellow-500" : "text-gray-300"
        }`}
      >
        ★
      </span>
    ));
  };

  return (
    <div className="mt-8">
      {/* Reviews Header */}
      <div className="flex items-center space-x-4 mb-6">
        <div className="flex items-center space-x-2">
          <span className="text-yellow-500 text-xl">★</span>
          <span className="text-2xl font-bold">{averageRating.toFixed(2)}</span>
        </div>
        <span className="text-gray-600">•</span>
        <span className="text-gray-600">{reviews.length} review{reviews.length > 1 ? 's' : ''}</span>
      </div>

      {/* Rating Breakdown */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm">Cleanliness</span>
            <div className="flex items-center space-x-2">
              <div className="w-24 h-1 bg-gray-200 rounded">
                <div className="w-5/6 h-1 bg-black rounded"></div>
              </div>
              <span className="text-sm font-semibold">4.8</span>
            </div>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm">Communication</span>
            <div className="flex items-center space-x-2">
              <div className="w-24 h-1 bg-gray-200 rounded">
                <div className="w-full h-1 bg-black rounded"></div>
              </div>
              <span className="text-sm font-semibold">5.0</span>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm">Check-in</span>
            <div className="flex items-center space-x-2">
              <div className="w-24 h-1 bg-gray-200 rounded">
                <div className="w-11/12 h-1 bg-black rounded"></div>
              </div>
              <span className="text-sm font-semibold">4.9</span>
            </div>
          </div>
        </div>
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm">Accuracy</span>
            <div className="flex items-center space-x-2">
              <div className="w-24 h-1 bg-gray-200 rounded">
                <div className="w-11/12 h-1 bg-black rounded"></div>
              </div>
              <span className="text-sm font-semibold">4.9</span>
            </div>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm">Location</span>
            <div className="flex items-center space-x-2">
              <div className="w-24 h-1 bg-gray-200 rounded">
                <div className="w-4/5 h-1 bg-black rounded"></div>
              </div>
              <span className="text-sm font-semibold">4.7</span>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm">Value</span>
            <div className="flex items-center space-x-2">
              <div className="w-24 h-1 bg-gray-200 rounded">
                <div className="w-5/6 h-1 bg-black rounded"></div>
              </div>
              <span className="text-sm font-semibold">4.8</span>
            </div>
          </div>
        </div>
      </div>

      {/* Individual Reviews */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map((review, index) => (
          <div key={index} className="pb-6">
            <div className="flex items-start space-x-4">
              <img
                src={review.avatar}
                alt={review.name}
                className="w-12 h-12 rounded-full object-cover flex-shrink-0"
              />
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-semibold text-gray-900">{review.name}</h4>
                  <div className="flex items-center">
                    {renderStars(review.rating)}
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-2">{review.date}</p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {review.comment}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Show More Button */}
      <div className="mt-6">
        <button className="border border-gray-900 text-gray-900 px-6 py-2 rounded-lg hover:bg-gray-50 transition duration-200">
          Show all {reviews.length} reviews
        </button>
      </div>
    </div>
  );
};

export default ReviewSection;
