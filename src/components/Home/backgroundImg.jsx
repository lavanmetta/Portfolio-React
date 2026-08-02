import React, { Component } from 'react'
import './home.css'

class BackgroundImg extends Component {

    render() {
        return (
            <div className="hero-backdrop">
                <div className="hero-grid"></div>
                <div className="hero-glow"></div>
            </div>
        );
    }
}

export default BackgroundImg;
