import React from 'react'
import './Author.css'

const Author = (author) => {
    return (
        <div>
            <div className="author">
                <div className="author_shax">
                    <img src={author.img} alt="" />
                    <div className="author_n">
                        <h3>{author.author_name}</h3>
                        <p>{author.author_location}</p>
                        <p>{author.author_stars}</p>
                    </div>
                </div>
                <div className="author_text">
                    <p>{author.author_text}</p>
                </div>
            </div>
        </div>
    )
}

export default Author
