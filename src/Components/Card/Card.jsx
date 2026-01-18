import React from 'react'
import "./Card.css"

const Card = (Card) => {
    return (
        <div>
            <div className="card">
                <div className="card-img">
                    <img className='card-imgs' src={Card.img} alt="" />
                </div>
                <div className="card-text">
                    <h4>{Card.card_text}</h4>
                    <p>{Card.price}</p>
                    <button>{Card.button}</button>
                </div>
            </div>
        </div>
    )
}

export default Card