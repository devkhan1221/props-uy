import React from 'react'
import "./Cotegory_card.css"

const Cotegory_card = (Cotegory_card) => {
  return (
    <div>
      <div className="cotegory_card">
        <img src={Cotegory_card.img} alt="" />
        <h3>{Cotegory_card.cote_text}</h3>
      </div>
    </div>
  )
}

export default Cotegory_card