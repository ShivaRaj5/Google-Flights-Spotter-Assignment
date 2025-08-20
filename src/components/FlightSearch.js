import React, { useState, useEffect } from "react";
import {
    FaPlane,
    FaCalendarAlt,
    FaUsers,
    FaCog,
    FaSearch,
} from "react-icons/fa";
import DatePicker from "react-datepicker";
import { useFlight } from "../context/FlightContext";
import { searchAirports, searchFlights } from "../services/flightApi";
import "./FlightSearch.css";
import "react-datepicker/dist/react-datepicker.css";

const FlightSearch = () => {
    const {
        searchParams,
        setSearchParams,
        airports,
        setAirports,
        setFlights,
        setLoading,
        setError,
        clearError,
    } = useFlight();

    const [originSuggestions, setOriginSuggestions] = useState([]);
    const [destinationSuggestions, setDestinationSuggestions] = useState([]);
    const [showOriginSuggestions, setShowOriginSuggestions] = useState(false);
    const [showDestinationSuggestions, setShowDestinationSuggestions] =
        useState(false);
    const [tripType, setTripType] = useState("roundtrip");

    useEffect(() => {
        // Set default dates
        if (!searchParams.departureDate) {
            setSearchParams({ departureDate: new Date() });
        }
        if (!searchParams.returnDate && tripType === "roundtrip") {
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            setSearchParams({ returnDate: tomorrow });
        }
    }, [
        tripType,
        setSearchParams,
        searchParams.departureDate,
        searchParams.returnDate,
    ]);

    const handleSearch = async () => {
        if (
            !searchParams.origin ||
            !searchParams.destination ||
            !searchParams.departureDate
        ) {
            setError("Please fill in all required fields");
            return;
        }

        if (!airports.origin || !airports.destination) {
            setError("Please select valid airports from the suggestions");
            return;
        }

        clearError();
        setLoading(true);

        try {
            // Prepare search parameters with proper airport IDs
            const searchParamsForAPI = {
                origin: airports.origin.skyId,
                destination: airports.destination.skyId,
                originEntityId:
                    airports.origin.entityId || airports.origin.skyId,
                destinationEntityId:
                    airports.destination.entityId || airports.destination.skyId,
                departureDate: searchParams.departureDate,
                returnDate: searchParams.returnDate,
                passengers: searchParams.passengers,
                cabinClass: searchParams.cabinClass,
            };

            // Use the real API to search for flights
            const flights = await searchFlights(searchParamsForAPI);
            setFlights(flights);
        } catch (error) {
            setError("Failed to search flights. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleOriginChange = async (value) => {
        setSearchParams({ origin: value });

        if (value.length > 2) {
            try {
                const airports = await searchAirports(value);
                setOriginSuggestions(airports);
                setShowOriginSuggestions(true);
            } catch (error) {
                console.error("Error searching airports:", error);
            }
        } else {
            setOriginSuggestions([]);
            setShowOriginSuggestions(false);
        }
    };

    const handleDestinationChange = async (value) => {
        setSearchParams({ destination: value });

        if (value.length > 2) {
            try {
                const airports = await searchAirports(value);
                setDestinationSuggestions(airports);
                setShowDestinationSuggestions(true);
            } catch (error) {
                console.error("Error searching airports:", error);
            }
        } else {
            setDestinationSuggestions([]);
            setShowDestinationSuggestions(false);
        }
    };

    const selectAirport = (airport, type) => {
        if (type === "origin") {
            setSearchParams({
                origin: airport.presentation?.title || airport.skyId,
            });
            setAirports({ origin: airport });
            setShowOriginSuggestions(false);
        } else {
            setSearchParams({
                destination: airport.presentation?.title || airport.skyId,
            });
            setAirports({ destination: airport });
            setShowDestinationSuggestions(false);
        }
    };

    const swapAirports = () => {
        const tempOrigin = searchParams.origin;
        const tempOriginAirport = airports.origin;

        setSearchParams({
            origin: searchParams.destination,
            destination: tempOrigin,
        });

        setAirports({
            origin: airports.destination,
            destination: tempOriginAirport,
        });
    };

    return (
        <div className="flight-search">
            <div className="search-container">
                <div className="search-header">
                    <h1>Find your ideal flight</h1>
                    <p>Search and compare flights from hundreds of airlines</p>
                </div>

                <div className="search-form">
                    <div className="trip-type-selector">
                        <button
                            className={`trip-type-btn ${
                                tripType === "roundtrip" ? "active" : ""
                            }`}
                            onClick={() => setTripType("roundtrip")}
                        >
                            Round trip
                        </button>
                        <button
                            className={`trip-type-btn ${
                                tripType === "oneway" ? "active" : ""
                            }`}
                            onClick={() => setTripType("oneway")}
                        >
                            One way
                        </button>
                    </div>

                    <div className="search-fields">
                        <div className="field-group departure-container">
                            <div className="field-container">
                                <label className="field-label">
                                    <FaPlane className="field-icon" />
                                    From
                                </label>
                                <input
                                    type="text"
                                    className="field-input"
                                    placeholder="Where from?"
                                    value={searchParams.origin}
                                    onChange={(e) =>
                                        handleOriginChange(e.target.value)
                                    }
                                    onFocus={() =>
                                        setShowOriginSuggestions(true)
                                    }
                                />
                                {showOriginSuggestions &&
                                    originSuggestions.length > 0 && (
                                        <div className="suggestions-dropdown">
                                            {originSuggestions.map(
                                                (airport, index) => (
                                                    <div
                                                        key={index}
                                                        className="suggestion-item"
                                                        onClick={() =>
                                                            selectAirport(
                                                                airport,
                                                                "origin"
                                                            )
                                                        }
                                                    >
                                                        <div className="suggestion-main">
                                                            <span className="suggestion-title">
                                                                {airport
                                                                    .presentation
                                                                    ?.title ||
                                                                    airport.skyId}
                                                            </span>
                                                            <span className="suggestion-subtitle">
                                                                {
                                                                    airport
                                                                        .presentation
                                                                        ?.subtitle
                                                                }
                                                            </span>
                                                        </div>
                                                        <span className="suggestion-code">
                                                            {airport.skyId}
                                                        </span>
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    )}
                            </div>
                            <div>
                                <button
                                    className="swap-button"
                                    onClick={swapAirports}
                                >
                                    <FaPlane className="swap-icon" />
                                </button>
                            </div>

                            <div className="field-container">
                                <label className="field-label">
                                    <FaPlane className="field-icon" />
                                    To
                                </label>
                                <input
                                    type="text"
                                    className="field-input"
                                    placeholder="Where to?"
                                    value={searchParams.destination}
                                    onChange={(e) =>
                                        handleDestinationChange(e.target.value)
                                    }
                                    onFocus={() =>
                                        setShowDestinationSuggestions(true)
                                    }
                                />
                                {showDestinationSuggestions &&
                                    destinationSuggestions.length > 0 && (
                                        <div className="suggestions-dropdown">
                                            {destinationSuggestions.map(
                                                (airport, index) => (
                                                    <div
                                                        key={index}
                                                        className="suggestion-item"
                                                        onClick={() =>
                                                            selectAirport(
                                                                airport,
                                                                "destination"
                                                            )
                                                        }
                                                    >
                                                        <div className="suggestion-main">
                                                            <span className="suggestion-title">
                                                                {airport
                                                                    .presentation
                                                                    ?.title ||
                                                                    airport.skyId}
                                                            </span>
                                                            <span className="suggestion-subtitle">
                                                                {
                                                                    airport
                                                                        .presentation
                                                                        ?.subtitle
                                                                }
                                                            </span>
                                                        </div>
                                                        <span className="suggestion-code">
                                                            {airport.skyId}
                                                        </span>
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    )}
                            </div>
                        </div>

                        <div className="field-group departure-container">
                            <div className="field-container">
                                <label className="field-label">
                                    <FaCalendarAlt className="field-icon" />
                                    Departure
                                </label>
                                <DatePicker
                                    selected={searchParams.departureDate}
                                    onChange={(date) =>
                                        setSearchParams({ departureDate: date })
                                    }
                                    minDate={new Date()}
                                    className="date-input"
                                    placeholderText="Select date"
                                />
                            </div>

                            {tripType === "roundtrip" && (
                                <div className="field-container">
                                    <label className="field-label">
                                        <FaCalendarAlt className="field-icon" />
                                        Return
                                    </label>
                                    <DatePicker
                                        selected={searchParams.returnDate}
                                        onChange={(date) =>
                                            setSearchParams({
                                                returnDate: date,
                                            })
                                        }
                                        minDate={
                                            searchParams.departureDate ||
                                            new Date()
                                        }
                                        className="date-input"
                                        placeholderText="Select date"
                                    />
                                </div>
                            )}
                        </div>

                        <div className="field-group departure-container">
                            <div className="field-container">
                                <label className="field-label">
                                    <FaUsers className="field-icon" />
                                    Passengers
                                </label>
                                <select
                                    className="select-input"
                                    value={searchParams.passengers}
                                    onChange={(e) =>
                                        setSearchParams({
                                            passengers: parseInt(
                                                e.target.value
                                            ),
                                        })
                                    }
                                >
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                                        <option key={num} value={num}>
                                            {num}{" "}
                                            {num === 1
                                                ? "passenger"
                                                : "passengers"}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="field-container">
                                <label className="field-label">
                                    <FaCog className="field-icon" />
                                    Cabin class
                                </label>
                                <select
                                    className="select-input"
                                    value={searchParams.cabinClass}
                                    onChange={(e) =>
                                        setSearchParams({
                                            cabinClass: e.target.value,
                                        })
                                    }
                                >
                                    <option value="economy">Economy</option>
                                    <option value="premium_economy">
                                        Premium Economy
                                    </option>
                                    <option value="business">Business</option>
                                    <option value="first">First</option>
                                </select>
                            </div>
                        </div>

                        <button
                            className="search-button"
                            onClick={handleSearch}
                        >
                            <FaSearch className="search-icon" />
                            Search flights
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FlightSearch;
