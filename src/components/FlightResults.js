import React from 'react';
import { FaPlane, FaInfoCircle, FaClock, FaMapMarkerAlt, FaDollarSign } from 'react-icons/fa';
import { useFlight } from '../context/FlightContext';
import './FlightResults.css';

const FlightResults = () => {
  const { flights, loading, error, searchParams } = useFlight();

  if (loading) {
    return (
      <div className="flight-results">
        <div className="results-container">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Searching for flights...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flight-results">
        <div className="results-container">
          <div className="error-container">
            <FaInfoCircle className="error-icon" />
            <p className="error-message">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!flights || flights.length === 0) {
    return (
      <div className="flight-results">
        <div className="results-container">
          <div className="no-results">
            <FaPlane className="no-results-icon" />
            <h3>No flights found</h3>
            <p>Try adjusting your search criteria or dates</p>
          </div>
        </div>
      </div>
    );
  }

  const formatPrice = (price) => {
    if (!price) return 'Price not available';
    return `$${price}`;
  };

  const formatDuration = (duration) => {
    if (!duration) return 'Duration not available';
    return duration;
  };

  const formatTime = (time) => {
    if (!time) return 'Time not available';
    return time;
  };

  return (
    <div className="flight-results">
      <div className="results-container">
        <div className="results-header">
          <h2>Flight Results</h2>
          <div className="results-summary">
            <span className="route">
              <FaMapMarkerAlt />
              {searchParams.origin} → {searchParams.destination}
            </span>
            <span>
              <FaClock />
              {searchParams.departureDate && searchParams.departureDate.toLocaleDateString()}
              {searchParams.returnDate && ` - ${searchParams.returnDate.toLocaleDateString()}`}
            </span>
            <span>
              <FaDollarSign />
              {flights.length} options found
            </span>
          </div>
        </div>

        <div className="results-filters">
          <div className="filter-group">
            <label>Sort by:</label>
            <select className="filter-select">
              <option value="price">Price</option>
              <option value="duration">Duration</option>
              <option value="departure">Departure Time</option>
            </select>
          </div>
        </div>

        <div className="flights-list">
          {flights.map((flight, index) => (
            <div key={flight.id || index} className="flight-card">
              <div className="flight-header">
                <div className="airline-info">
                  <h3>{flight.legs?.[0]?.carriers?.marketing?.[0]?.name || 'Airline not specified'}</h3>
                  <span className="flight-number">
                    {flight.legs?.[0]?.carriers?.marketing?.[0]?.flightNumber || 'Flight number not available'}
                  </span>
                </div>
                <div className="flight-price">
                  <span className="price-amount">
                    {formatPrice(flight.pricingOptions?.[0]?.price?.amount)}
                  </span>
                  <span className="price-currency">
                    {flight.pricingOptions?.[0]?.price?.currency || 'USD'}
                  </span>
                </div>
              </div>

              <div className="flight-details">
                <div className="flight-route">
                  <div className="departure">
                    <div className="time">{formatTime(flight.legs?.[0]?.departure)}</div>
                    <div className="airport">{flight.legs?.[0]?.origin?.name || 'Origin not specified'}</div>
                    <div className="city">{flight.legs?.[0]?.origin?.cityName || 'City not specified'}</div>
                  </div>
                  
                  <div className="flight-path">
                    <div className="path-line"></div>
                    <FaPlane className="plane-icon" />
                    <div className="duration">{formatDuration(flight.legs?.[0]?.durationInMinutes)} min</div>
                  </div>
                  
                  <div className="arrival">
                    <div className="time">{formatTime(flight.legs?.[0]?.arrival)}</div>
                    <div className="airport">{flight.legs?.[0]?.destination?.name || 'Destination not specified'}</div>
                    <div className="city">{flight.legs?.[0]?.destination?.cityName || 'City not specified'}</div>
                  </div>
                </div>
              </div>

              <div className="flight-footer">
                <div className="flight-stops">
                  {flight.legs?.[0]?.stopCount === 0 ? 'Non-stop' : `${flight.legs?.[0]?.stopCount} stop${flight.legs?.[0]?.stopCount > 1 ? 's' : ''}`}
                </div>
                <button className="select-flight-btn">Select</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FlightResults; 