const API_BASE_URL = "https://sky-scrapper.p.rapidapi.com";
const API_KEY = "706f5885acmshc5604a6cb1446abp17ba54jsne5ecec8f6300";

const headers = {
    "X-RapidAPI-Key": API_KEY,
    "X-RapidAPI-Host": "sky-scrapper.p.rapidapi.com",
};

export const searchAirports = async (query) => {
    try {
        const response = await fetch(
            `${API_BASE_URL}/api/v1/flights/searchAirport?query=${encodeURIComponent(
                query
            )}`,
            {
                method: "GET",
                headers,
            }
        );

        if (!response.ok) {
            throw new Error("Failed to search airports");
        }

        const data = await response.json();
        return data.data || [];
    } catch (error) {
        console.error("Error searching airports:", error);
        throw error;
    }
};

export const searchFlights = async (params) => {
    try {
        const {
            origin,
            destination,
            originEntityId,
            destinationEntityId,
            returnDate,
            passengers,
            cabinClass,
        } = params;

        // Format dates for API
        const formatDate = (date) => {
            if (!date) return null;
            return date.toISOString().split("T")[0];
        };

        const queryParams = new URLSearchParams({
            originSkyId: origin,
            destinationSkyId: destination,
            originEntityId: originEntityId,
            destinationEntityId: destinationEntityId,
            cabinClass: cabinClass || "economy",
            adults: passengers.toString(),
            sortBy: "best",
            currency: "USD",
            market: "en-US",
            countryCode: "US",
        });

        if (returnDate) {
            queryParams.append("returnDate", formatDate(returnDate));
        }

        const response = await fetch(
            `${API_BASE_URL}/api/v2/flights/searchFlights?${queryParams}`,
            {
                method: "GET",
                headers,
            }
        );

        if (!response.ok) {
            throw new Error("Failed to search flights");
        }

        const data = await response.json();
        return data.data || [];
    } catch (error) {
        console.error("Error searching flights:", error);
        throw error;
    }
};

export const getFlightDetails = async (flightId) => {
    try {
        const response = await fetch(
            `${API_BASE_URL}/api/v1/flights/getFlightDetails?id=${flightId}`,
            {
                method: "GET",
                headers,
            }
        );

        if (!response.ok) {
            throw new Error("Failed to get flight details");
        }

        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error("Error getting flight details:", error);
        throw error;
    }
};

export const getNearbyAirports = async (latitude, longitude) => {
    try {
        const response = await fetch(
            `${API_BASE_URL}/api/v1/flights/getNearByAirports?latitude=${latitude}&longitude=${longitude}`,
            {
                method: "GET",
                headers,
            }
        );

        if (!response.ok) {
            throw new Error("Failed to get nearby airports");
        }

        const data = await response.json();
        return data.data || [];
    } catch (error) {
        console.error("Error getting nearby airports:", error);
        throw error;
    }
};
