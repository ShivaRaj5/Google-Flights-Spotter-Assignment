# Google Flights Clone

A responsive, modern flight search application built with React that mimics the design and functionality of Google Flights. This application integrates with the Sky Scrapper API to provide real-time flight search capabilities.

## Features

- **Modern UI/UX**: Clean, professional design inspired by Google Flights
- **Responsive Design**: Fully responsive across all device sizes
- **Flight Search**: Search for flights with origin, destination, dates, and passenger preferences
- **Airport Autocomplete**: Intelligent airport search with suggestions
- **Trip Types**: Support for round-trip and one-way flights
- **Real-time Results**: Live flight search results with filtering options
- **Mock Data**: Includes mock flight data for development and testing

## Screenshots

The application features:
- A beautiful gradient header with flight search form
- Airport search with autocomplete suggestions
- Date picker for departure and return dates
- Passenger and cabin class selection
- Flight results with detailed information
- Responsive design for mobile and desktop

## Technologies Used

- **React 18**: Modern React with hooks and context
- **CSS3**: Custom styling with responsive design
- **React DatePicker**: Date selection component
- **React Icons**: Icon library for UI elements
- **Context API**: State management
- **Sky Scrapper API**: Flight search API (RapidAPI)

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd google-flights-clone
```

2. Install dependencies:
```bash
npm install
```

3. Configure API Key:
   - Sign up for a RapidAPI account
   - Subscribe to the Sky Scrapper API
   - Get your API key from RapidAPI
   - Update the `API_KEY` constant in `src/services/flightApi.js`

4. Start the development server:
```bash
npm start
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Configuration

### Sky Scrapper API Setup

1. Visit [RapidAPI Sky Scrapper](https://rapidapi.com/apiheya/api/sky-scrapper)
2. Subscribe to a plan (Basic plan offers 20 requests/month)
3. Copy your API key
4. Update the `API_KEY` constant in `src/services/flightApi.js`

```javascript
const API_KEY = 'YOUR_ACTUAL_API_KEY_HERE';
```

### API Endpoints Used

- **Search Airports**: `/api/v1/flights/searchAirport`
- **Search Flights**: `/api/v1/flights/searchFlights`
- **Nearby Airports**: `/api/v1/flights/getNearByAirports`

## Project Structure

```
src/
├── components/
│   ├── Header.js              # Application header
│   ├── Header.css
│   ├── FlightSearch.js        # Main search form
│   ├── FlightSearch.css
│   ├── FlightResults.js       # Flight results display
│   └── FlightResults.css
├── context/
│   └── FlightContext.js       # State management
├── services/
│   └── flightApi.js           # API service functions
├── App.js                     # Main application component
├── App.css                    # Global styles
└── index.js                   # Application entry point
```

## Usage

### Basic Flight Search

1. **Select Trip Type**: Choose between round-trip or one-way
2. **Enter Origin**: Type city or airport name (autocomplete available)
3. **Enter Destination**: Type city or airport name (autocomplete available)
4. **Select Dates**: Choose departure and return dates
5. **Set Preferences**: Select number of passengers and cabin class
6. **Search**: Click "Search flights" to find available flights

### Features

- **Airport Swap**: Click the swap button to exchange origin and destination
- **Smart Suggestions**: Airport search provides intelligent suggestions
- **Date Validation**: Return date automatically set to day after departure
- **Responsive Filters**: Sort and filter flight results
- **Loading States**: Visual feedback during search operations

## Customization

### Styling

The application uses custom CSS with CSS variables for easy theming. Main color scheme:

- Primary: `#1a73e8` (Google Blue)
- Background: `#f8f9fa`
- Text: `#1a1a1a`
- Accent: `#667eea` to `#764ba2` (gradient)

### Adding New Features

1. **New Components**: Create in `src/components/`
2. **State Management**: Extend `FlightContext.js`
3. **API Integration**: Add new functions in `flightApi.js`
4. **Styling**: Create corresponding CSS files

## Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Netlify

1. Build the project: `npm run build`
2. Drag the `build` folder to Netlify
3. Configure environment variables if needed

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Deploy: `vercel`

## API Rate Limits

- **Basic Plan**: 20 requests/month
- **Pro Plan**: 10,000 requests/month
- **Ultra Plan**: 40,000 requests/month
- **Mega Plan**: 300,000 requests/month

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## Troubleshooting

### Common Issues

1. **API Key Not Working**: Ensure your RapidAPI subscription is active
2. **No Flight Results**: Check API rate limits and subscription status
3. **Styling Issues**: Clear browser cache and restart development server
4. **Date Picker Not Working**: Ensure all dependencies are installed

### Debug Mode

Enable console logging by setting:
```javascript
const DEBUG = true; // In flightApi.js
```

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- **Google Flights**: Design inspiration
- **Sky Scrapper API**: Flight data provider
- **React Community**: Open source contributions
- **RapidAPI**: API marketplace platform

## Support

For support and questions:
- Create an issue in the repository
- Check the API documentation
- Review the troubleshooting section

---

**Note**: This is a demonstration application. For production use, ensure proper error handling, security measures, and API key management.
