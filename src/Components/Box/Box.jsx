import React from 'react'
import "./Box.css"

const Box = (box) => {
  return (
    <div>
      <div className="box">
        <img src={box.img} alt="" />
        <h2>{box.text}</h2>
        <p>{box.p_text}</p>
      </div>
    </div>
  )
}

export default Box