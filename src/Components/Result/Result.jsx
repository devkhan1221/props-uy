import React from 'react'
import "./Result.css"

const Result = (result) => {
  return (
    <div>
        <div className="result">
          <h3>{result.h4_text}</h3>
          <p>{result.p_text}</p>
          <button>{result.button}</button>
        </div>
    </div>
  )
}

export default Result