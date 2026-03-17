// Redux це бібліотека для керування станом у React додатку.
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addNumber } from "../actions/counterActions";

function AddNumber() {
  const [value, setValue] = useState(0);
  const dispatch = useDispatch();

  return (
    <div>
      <input
        type="number"
        onChange={(e) => setValue(Number(e.target.value))}
      />

      <button onClick={() => dispatch(addNumber(value))}>
        Add number
      </button>
    </div>
  );
}

export default AddNumber;