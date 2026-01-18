import React from 'react'
import './Blog.css'

const Blog = (blog) => {
  return (
    <div>
      <div className="blog">
        <img src={blog.img} alt="" />
        <h3>{blog.blog_text}</h3>
        <p>{blog.blog_p}</p>
      </div>
    </div>
  )
}

export default Blog