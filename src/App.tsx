import React from "react";
// import ThemeSwitcher from "./views/components/ThemeSwitcher";
// import ChangeState from "./views/components/ChangeState";
// import RandomNumber from "./views/components/RandomNumber";
// import Profile from "./views/Profile";   // bài 1
// import ListUser from "../src/views/components/ListUser"; // bài 2
// import Counter from "./views/components/Counter";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"; 
import Register from "../src/views/components/Register";  
import Login from "../src/views/components/Login";  

const App: React.FC = () => {
  return (
    <div>
      
      {/* <Profile />  // bật khi làm bài 1 */}
      {/* <ListUser />    */}
      {/* <Counter/> */}
      {/* <RandomNumber/> */}
      {/* <ChangeState /> */}
      {/* <ThemeSwitcher /> */}
       <BrowserRouter>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/register" style={{ marginRight: "10px" }}>Đăng ký</Link>
        <Link to="/login">Đăng nhập</Link>
      </nav>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
    </div>
  );
};

export default App;
