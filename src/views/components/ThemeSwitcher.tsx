import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { toggleTheme } from "../../store/themeSlice";

const ThemeSwitcher: React.FC = () => {
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);
  const dispatch = useDispatch();

  return (
    <div
      style={{
        backgroundColor: darkMode ? "#000" : "#fff",
        color: darkMode ? "#fff" : "#000",
        minHeight: "100px",
        padding: "20px",
        border: "1px solid #ccc",
      }}
    >
      <label>
        <input
          type="checkbox"
          checked={darkMode}
          onChange={() => dispatch(toggleTheme())}
        />
        {darkMode ? "Tối" : "Sáng"}
      </label>
      <h2>Chế độ {darkMode ? "Tối" : "Sáng"}</h2>
    </div>
  );
};

export default ThemeSwitcher;
