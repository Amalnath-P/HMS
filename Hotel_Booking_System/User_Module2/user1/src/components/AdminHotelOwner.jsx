import React, { useState, useEffect } from "react";
import { Table, Button, Form, Alert, Container } from "react-bootstrap";
import AdminNavbars from "./AdminNavbars";
import AdminSidebar from "./AdminSidebar";

const AdminHotelOwner = () => {
  const [hotels, setHotels] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedHotel, setSelectedHotel] = useState({});
  const [isAdding, setIsAdding] = useState(false);
  const [newHotel, setNewHotel] = useState({
    hotelName: "",
    totalRooms: "",
    contactInfo: "",
    hotelAddress: "",
  });
  const [successMessage, setSuccessMessage] = useState("");

  // Clear success messages
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage("");
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  // Load from localStorage
  useEffect(() => {
    const storedHotels = JSON.parse(localStorage.getItem("hotels")) || [];
    setHotels(storedHotels);
  }, []);

  // Save to localStorage
  const saveToLocalStorage = (updatedHotels) => {
    localStorage.setItem("hotels", JSON.stringify(updatedHotels));
  };

  // ---------------- Validation + Edit ----------------
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "hotelName" || name === "hotelAddress") {
      if (/^[a-zA-Z0-9\s]*$/.test(value)) {
        setSelectedHotel({ ...selectedHotel, [name]: value });
      }
    } else if (name === "totalRooms" || name === "contactInfo") {
      if (/^\d*$/.test(value)) {
        setSelectedHotel({ ...selectedHotel, [name]: value });
      }
    }
  };

  // ---------------- Validation + New ----------------
  const handleNewChange = (e) => {
    const { name, value } = e.target;

    if (name === "hotelName" || name === "hotelAddress") {
      if (/^[a-zA-Z0-9\s]*$/.test(value)) {
        setNewHotel({ ...newHotel, [name]: value });
      }
    } else if (name === "totalRooms" || name === "contactInfo") {
      if (/^\d*$/.test(value)) {
        setNewHotel({ ...newHotel, [name]: value });
      }
    }
  };

  // ---------------- Actions ----------------
  const handleSelect = (index) => {
    setSelectedId(index);
    setSelectedHotel(hotels[index]);
  };

  const handleSave = () => {
    const updatedHotels = [...hotels];
    updatedHotels[selectedId] = selectedHotel;
    setHotels(updatedHotels);
    saveToLocalStorage(updatedHotels);
    setSelectedId(null);
    setSuccessMessage("Hotel updated successfully!");
  };

  const handleCancel = () => {
    setSelectedId(null);
    setSelectedHotel({});
  };

  const handleDelete = (index) => {
    const updatedHotels = hotels.filter((_, i) => i !== index);
    setHotels(updatedHotels);
    saveToLocalStorage(updatedHotels);
    setSuccessMessage("Hotel deleted successfully!");
  };

  const handleAddHotel = () => {
    if (
      newHotel.hotelName &&
      newHotel.totalRooms &&
      newHotel.contactInfo &&
      newHotel.hotelAddress
    ) {
      const updatedHotels = [...hotels, newHotel];
      setHotels(updatedHotels);
      saveToLocalStorage(updatedHotels);

      setNewHotel({
        hotelName: "",
        totalRooms: "",
        contactInfo: "",
        hotelAddress: "",
      });
      setIsAdding(false);
      setSuccessMessage("New hotel added successfully!");
    }
  };

  const handleCancelAdd = () => {
    setNewHotel({
      hotelName: "",
      totalRooms: "",
      contactInfo: "",
      hotelAddress: "",
    });
    setIsAdding(false);
  };

  // ---------------- Render ----------------
  return (
    <div>
      {/* Navbar */}
      <AdminNavbars />

      <div className="d-flex">
        {/* Sidebar */}
        <div
          style={{
            width: "250px",
            position: "fixed",
            top: "56px", // height of navbar
            left: 0,
            bottom: 0,
            background: "#000",
            color: "#fff",
            overflowY: "auto",
          }}
        >
          <AdminSidebar />
        </div>

        {/* Main content */}
        <div
          style={{
            marginLeft: "250px",
            marginTop: "56px",
            padding: "20px",
            width: "100%",
          }}
        >
          <Container fluid>
            <h2 className="mb-3">Manage Hotel Owners</h2>
            <p>Easily add and manage hotel details including rooms, contact info, and address.</p>

            {successMessage && (
              <Alert variant="success" className="text-center">
                {successMessage}
              </Alert>
            )}

            <Table striped bordered hover className="text-center shadow-sm">
              <thead>
                <tr>
                  <th>Hotel Name</th>
                  <th>Total Rooms</th>
                  <th>Contact Info</th>
                  <th>Address</th>
                  <th colSpan={2}>Action</th>
                </tr>
              </thead>
              <tbody>
                {hotels.map((data, index) => (
                  <tr key={index}>
                    {/* Hotel Name */}
                    <td>
                      {selectedId === index ? (
                        <Form.Control
                          type="text"
                          name="hotelName"
                          value={selectedHotel.hotelName || ""}
                          onChange={handleChange}
                          placeholder="Enter hotel name"
                        />
                      ) : (
                        data.hotelName
                      )}
                    </td>

                    {/* Total Rooms */}
                    <td>
                      {selectedId === index ? (
                        <Form.Control
                          type="text"
                          name="totalRooms"
                          value={selectedHotel.totalRooms || ""}
                          onChange={handleChange}
                          placeholder="Enter total rooms"
                        />
                      ) : (
                        data.totalRooms
                      )}
                    </td>

                    {/* Contact Info */}
                    <td>
                      {selectedId === index ? (
                        <Form.Control
                          type="text"
                          name="contactInfo"
                          value={selectedHotel.contactInfo || ""}
                          onChange={handleChange}
                          placeholder="Enter contact info"
                        />
                      ) : (
                        data.contactInfo
                      )}
                    </td>

                    {/* Address */}
                    <td>
                      {selectedId === index ? (
                        <Form.Control
                          as="textarea"
                          rows={2}
                          name="hotelAddress"
                          value={selectedHotel.hotelAddress || ""}
                          onChange={handleChange}
                          placeholder="Enter address"
                        />
                      ) : (
                        data.hotelAddress
                      )}
                    </td>

                    {/* Action Buttons */}
                    <td>
                      {selectedId === index ? (
                        <Button onClick={handleSave} className="btn-primary btn-sm">
                          Save
                        </Button>
                      ) : (
                        <Button className="btn-success btn-sm" onClick={() => handleSelect(index)}>
                          Edit
                        </Button>
                      )}
                    </td>
                    <td>
                      {selectedId === index ? (
                        <Button onClick={handleCancel} variant="warning" size="sm">
                          Cancel
                        </Button>
                      ) : (
                        <Button onClick={() => handleDelete(index)} className="btn-danger btn-sm">
                          Delete
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}

                {/* ---------- ADD NEW HOTEL ROW ---------- */}
                {isAdding ? (
                  <tr>
                    <td>
                      <Form.Control
                        type="text"
                        name="hotelName"
                        value={newHotel.hotelName}
                        onChange={handleNewChange}
                        placeholder="Enter hotel name"
                      />
                    </td>
                    <td>
                      <Form.Control
                        type="text"
                        name="totalRooms"
                        value={newHotel.totalRooms}
                        onChange={handleNewChange}
                        placeholder="Enter total rooms"
                      />
                    </td>
                    <td>
                      <Form.Control
                        type="text"
                        name="contactInfo"
                        value={newHotel.contactInfo}
                        onChange={handleNewChange}
                        placeholder="Enter contact info"
                      />
                    </td>
                    <td>
                      <Form.Control
                        as="textarea"
                        rows={2}
                        name="hotelAddress"
                        value={newHotel.hotelAddress}
                        onChange={handleNewChange}
                        placeholder="Enter address"
                      />
                    </td>
                    <td>
                      <Button onClick={handleAddHotel} className="btn-primary btn-sm">
                        Save
                      </Button>
                    </td>
                    <td>
                      <Button onClick={handleCancelAdd} variant="warning" size="sm">
                        Cancel
                      </Button>
                    </td>
                  </tr>
                ) : (
                  <tr>
                    <td colSpan={6}>
                      <Button onClick={() => setIsAdding(true)} className="btn-info btn-sm">
                        + Add New Hotel
                      </Button>
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </Container>
        </div>
      </div>
    </div>
  );
};

export default AdminHotelOwner;
