import React from "react";
import { Card, Badge, Button } from "react-bootstrap";
import { FaStar, FaMapMarkerAlt } from "react-icons/fa";

const HotelCard = ({ room }) => {
  if (!room) return null; // Safety check

  return (
    <Card className="mb-4 shadow-sm rounded">
      <Card.Img variant="top" src={room.image} alt={room.name} />
      <Card.Body>
        {/* Hotel Name and Stars */}
        <div className="d-flex justify-content-between align-items-center mb-2">
          <Card.Title className="mb-0">{room.name}</Card.Title>
          <div className="d-flex align-items-center text-warning gap-1">
            {Array(room.stars)
              .fill(0)
              .map((_, idx) => (
                <FaStar key={idx} />
              ))}
          </div>
        </div>

        {/* Address */}
        <div className="d-flex align-items-center gap-2 mb-2 text-muted">
          <FaMapMarkerAlt />
          <span>{room.address}</span>
        </div>

        {/* Amenities */}
        <div className="mb-2 d-flex flex-wrap gap-2">
          {room.amenities.map((amenity, idx) => (
            <Badge key={idx} bg="light" text="dark">
              {amenity}
            </Badge>
          ))}
        </div>

        {/* Price and Button */}
        <div className="d-flex justify-content-between align-items-center mt-3">
          <h6 className="mb-0">${room.price}/night</h6>
        
        </div>
      </Card.Body>
    </Card>
  );
};

export default HotelCard;
