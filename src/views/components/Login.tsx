import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../store";

const Login: React.FC = () => {
  const registeredUser = useSelector(
    (state: RootState) => state.auth.registeredUser
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Tự động điền thông tin sau khi đăng ký
  useEffect(() => {
    if (registeredUser) {
      setEmail(registeredUser.email);
      setPassword(registeredUser.password);
    }
  }, [registeredUser]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (registeredUser?.email === email && registeredUser?.password === password) {
      alert("Đăng nhập thành công!");
    } else {
      alert("Sai email hoặc mật khẩu!");
    }
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "20px", width: "250px" }}>
      <h2>Đăng nhập</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Nhập email..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: "100%", marginBottom: "10px" }}
        />
        <input
          type="password"
          placeholder="Nhập mật khẩu..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: "100%", marginBottom: "10px" }}
        />
        <button type="submit" style={{ width: "100%" }}>
          Đăng nhập
        </button>
      </form>
    </div>
  );
};

export default Login;
