import React from "react";
import "./App.css";
import Header from "./components/Header";
import FlightSearch from "./components/FlightSearch";
import FlightResults from "./components/FlightResults";
import { FlightProvider } from "./context/FlightContext";

function App() {
    return (
        <FlightProvider>
            <div className="App">
                <Header />
                <main className="main-content">
                    <FlightSearch />
                    <FlightResults />
                </main>
            </div>
        </FlightProvider>
    );
}

export default App;
