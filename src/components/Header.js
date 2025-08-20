import React from "react";
import { FaPlane } from "react-icons/fa";
import "./Header.css";

const Header = () => {
    return (
        <header className="header">
            <div className="header-container">
                <div className="header-left">
                    <div className="logo">
                        <FaPlane className="logo-icon" />
                        <span className="logo-text">Google Flights</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
