import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { addRandomNumber, clearNumbers } from "../../store/randomNumberSlice";

const RandomNumber: React.FC = () => {
  const numbers = useSelector((state: RootState) => state.randomNumber.numbers);
  const dispatch = useDispatch();

  const handleGenerate = () => {
    const newNumber = Math.floor(Math.random() * 100); // random 0-99
    dispatch(addRandomNumber(newNumber));
  };

  return (
    <div>
      <h2>Random Number Generator</h2>
      <p>{JSON.stringify(numbers)}</p>
      <button onClick={handleGenerate}>Generate Random Number</button>
      <button onClick={() => dispatch(clearNumbers())}>Clear</button>
    </div>
  );
};

export default RandomNumber;
