export const rooms = [
  { id: 1, name: "Deluxe Suite", price: 200, status: "Available" },
  { id: 2, name: "Single Room", price: 80, status: "Booked" },
  { id: 3, name: "Double Room", price: 120, status: "Available" },
  { id: 4, name: "Queen Room", price: 150, status: "Available" },
  { id: 5, name: "King Suite", price: 250, status: "Booked" },
];

export const bookings = [
  { id: 1, room: "Deluxe Suite", date: "2025-09-03", status: "Confirmed" },
  { id: 2, room: "Single Room", date: "2025-09-03", status: "Confirmed" },
  { id: 3, room: "King Suite", date: "2025-09-02", status: "Pending" },
  { id: 4, room: "Double Room", date: "2025-09-01", status: "Cancelled" },
  { id: 5, room: "Queen Room", date: "2025-08-31", status: "Confirmed" },
];