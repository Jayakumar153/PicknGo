import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PostTrip from "./pages/PostTrip";
import SearchTrips from "./pages/SearchTrips";
import Footer from "./components/Footer";
import TripRequests from "./pages/TripRequests";
import TripHistory from "./pages/TripHistory";
import DriverVerification from "./pages/DriverVerification";
import PassengerVerification from "./pages/PassengerVerification";


function App() {
  return (
    <>
      <Navbar />
      <div className="pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post-trip" element={<PostTrip />} />
          <Route path="/search-Trips" element={<SearchTrips />} />
          <Route path="/trip-requests" element={<TripRequests />} />
          <Route path="/trip-History" element={<TripHistory />} />
          <Route path="/Driver-verification" element={<DriverVerification/>}/>
          <Route path="/Passenger-Verification" element={<PassengerVerification/>}/>
         
        </Routes>
        <div>
          <Footer/>
        </div>
        
      </div>
    </>
  );
}

export default App;
