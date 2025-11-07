import React from "react";
import { Modal, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { closeModal } from "../features/ui/uiSlice";
import TemperatureChart from "./Charts/TemperatureChart";

const DetailModal = ({ show, city }) => {
  const dispatch = useDispatch();
  if (!city || !city.forecast) return null;

  return (
    <Modal show={show} onHide={() => dispatch(closeModal())} centered>
      <Modal.Header closeButton>
        <Modal.Title>{city.name} - Detailed Weather</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <TemperatureChart data={city.forecast} />
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={() => dispatch(closeModal())}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default DetailModal;
