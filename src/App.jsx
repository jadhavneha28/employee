import { Route, Routes } from "react-router-dom";
import "./App.css";
import Welcome from "./component/Welcome";
import Login from "./component/Login";
import EmployeeDashboard from "./component/EmployeeDashboard";
import Register from "./component/Register";
import EmployeeProfile from "./component/EmployeeProfile";


function App() {
  return (
    <>
   
      <Routes>
        <Route path="/" element={<Welcome />}></Route>

        <Route path="/login" element={<Login />}></Route>

        <Route path="/dashboard" element={<EmployeeDashboard />}></Route>
        
         <Route path="/register" element={<Register/>}></Route>
 <Route path="/employee-profile/:id" element={<EmployeeProfile/>}></Route>
      </Routes>
        
      
    </>
  );
}

export default App;