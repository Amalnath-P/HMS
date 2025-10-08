import React, { useEffect, useState } from "react";
import { Table ,Container} from "react-bootstrap";
import "../components/Style.css";
import Navbars from "../components/Navbars";
import Sidebar from "../components/Sidebar";
import "../components/Style.css";



function Booking(){
  const defaultHotels=[
  {hotelName:"Ocean View Resort",totalRooms: 678,contactInfo:9887676541,hotelAddress:"Ernakulam"},
  {hotelName:"City Inn",totalRooms: 678,contactInfo:9887676541,hotelAddress:"Ernakulam"},
  {hotelName:"Hilltop Hotel",totalRooms: 678,contactInfo:9887676541,hotelAddress:"Ernakulam"},
  {hotelName:"Sunset Lodge",totalRooms: 678,contactInfo:9887676541,hotelAddress:"Ernakulam"},
]
 const[list,setList]=useState(defaultHotels);
 useEffect(() => {
    const storedHotels = JSON.parse(localStorage.getItem("hotels")) || [];


    const mergedHotels = [...defaultHotels, ...storedHotels];
    setList(mergedHotels);
  }, []);


return( <div> <Navbars/><Sidebar/>
  <Container fluid className="p-4"><br /><br />
        <h2 className="mb-4">Hotel Details</h2></Container>

<Table striped bordered hover responsive className="custom-table shadow-sm">
                  <thead>
                    <tr>
                      <th>SL NO:</th>
                      <th>Hotel Name</th>
                      <th>Total Rooms</th>
                      <th>Contact info</th>
                      <th>Address</th>
                    </tr>
                  </thead>
                  <tbody>
                    {list.map((booking,index) => (
                      <tr key={booking.id}>
                        <td>{index+1}</td>
                        <td>{booking.hotelName}</td>
                        <td>{booking.totalRooms}</td>
                        <td>{booking.contactInfo}</td>
                        <td>{booking.hotelAddress}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
</div>
  //  <Table striped bordered hover>
  //     <thead>
  //       <tr>
  //         <th>
  //           Hotel Name
  //         </th>
  //         <th>Total Rooms</th>
  //         <th>Contact Info</th>
  //         <th>Address</th>
  //       </tr>
  //     </thead>
  //     <tbody>
  //       <tr>
  //         <td>Ocean View Resort</td>
  //         <td>987</td>
  //         <td>9412334444</td>
  //         <td>Ernakulam</td>
  //       </tr>
  //       </tbody>
  //       <tbody>
  //       <tr>
  //         <td>Ocean View Resort</td>
  //         <td>987</td>
  //         <td>9412334444</td>
  //         <td>Ernakulam</td>
  //       </tr>
  //       </tbody>
  //       <tbody>
  //       <tr>
  //         <td>Hilltop Hotel</td>
  //         <td>987</td>
  //         <td>9412334444</td>
  //         <td>Ernakulam</td>
  //       </tr>
  //       </tbody>
  //       <tbody>
  //       <tr>
  //         <td>Sunset Lodge</td>
  //         <td>987</td>
  //         <td>9412334444</td>
  //         <td>Ernakulam</td>
  //       </tr>
  //       </tbody>
  //       </Table>
)
}
export default Booking;