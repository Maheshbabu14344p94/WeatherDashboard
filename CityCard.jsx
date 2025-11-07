import React from "react";
import { Card } from "react-bootstrap";
import { WiHumidity, WiStrongWind } from "react-icons/wi";

const CityCard = ({ city, onClick }) => {
  if (!city.current) return null;
  const { temp, humidity } = city.current.main;
  const { description, icon } = city.current.weather[0];
  const { speed } = city.current.wind;

  return (
    <Card className="shadow-lg city-card" onClick={onClick}>
      <Card.Body className="text-center">
        <Card.Title>{city.name}</Card.Title>
        <img
          src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
          alt="weather-icon"
        />
        <h2>{Math.round(temp)}°C</h2>
        <p className="text-muted">{description}</p>
        <div className="d-flex justify-content-around mt-3">
          <p><WiHumidity /> {humidity}%</p>
          <p><WiStrongWind /> {speed} m/s</p>
        </div>
      </Card.Body>
    </Card>
  );
};

export default CityCard;
