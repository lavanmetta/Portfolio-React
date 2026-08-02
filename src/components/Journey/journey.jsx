import React from "react"
import { Chrono } from "react-chrono";
import './journey.css'
import { getTimeline } from "../Data/data";


const Journey = () => {
 

  return (
    <div className="timeline">
    <div className="heading-timeline">
       <h2>My Journey</h2>
    </div>
    <div className="main-timeline">
  <Chrono
    items={getTimeline()}
    mode="VERTICAL_ALTERNATING"
    theme={{
      primary: "#d4af37",
      secondary: "#13284f",
      cardBgColor: "#0f2350",
      cardForeColor: "#f5f6fa",
      titleColor: "#f5f6fa",
      titleColorActive: "#d4af37"
    }}
  />
</div>
</div>
  )
}


export default Journey;