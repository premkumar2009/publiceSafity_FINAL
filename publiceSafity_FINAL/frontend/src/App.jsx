
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Public from "./pages/Public";
import ViewAlert from "./pages/ViewAlert";
export default function App(){
 return (
  <BrowserRouter>
   <Routes>
    <Route path="/" element={<Login/>}/>
    <Route path="/dashboard" element={<Dashboard/>}/>
    <Route path="/dashboard/:id" element={<Dashboard/>}/>
    <Route path="/public" element={<Public/>}/>
    <Route path="/public/:id" element={<ViewAlert/>}/>
   </Routes>
  </BrowserRouter>
 );
}
