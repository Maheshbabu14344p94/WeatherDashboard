import React from "react";
import { useSelector, useDispatch } from "react-redux";
import CityCard from "./CityCard";
import SearchBar from "./SearchBar";
import DetailModal from "./DetailModal";
import { openModal } from "../features/ui/uiSlice";

const Dashboard = () => {
  const { cities } = useSelector((state) => state.weather);
  const { showModal, selectedCity } = useSelector((state) => state.ui);
  const dispatch = useDispatch();

  return (
    <div className="dashboard container py-5">
      <h1 className="text-center mb-4">🌦 Weather Analytics Dashboard</h1>
      <SearchBar />
      <div className="city-grid">
        {cities.map((city, index) => (
          <CityCard key={index} city={city} onClick={() => dispatch(openModal(city))} />
        ))}
      </div>
      <DetailModal show={showModal} city={selectedCity} />
    </div>
  );
};

export default Dashboard;
