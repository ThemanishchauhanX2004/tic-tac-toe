import React from 'react';
import "./TicTakToe.css";
import useLogic from './useLogic';

function TicTakToe() {
  let { board, handleClick, isXNext, setIsXNext, resetGame, getStatusMessage , setBoard } = useLogic();
  
  let handleSelect = (e) => {
    let selected = e.target.value === "true"
  setIsXNext(selected);
  setBoard(Array(9).fill(null))
  
}


  return (
    <div className='container'>
      <div className='status'>
        <span>{getStatusMessage()}</span>
      </div>
       
 <div className='selector'>
  <label>Choose a symbol</label>
<select onChange={handleSelect} value={isXNext.toString}>
  <option value="select">select</option>
<option value="true">x</option>
<option value="false">O</option>
</select>
 </div>

      <div className='game'>
        {board.map((val, index) => (
          <button
            key={index}
            className='box'
            onClick={() => handleClick(index)}
            disabled={val !== null}
          >
            {val}
          </button>
        ))}
      </div>
              <button className='reset' onClick={resetGame}>Reset</button>
    </div>
  );
}

export default TicTakToe;
