import React from "react";
import "./App.css";
import Cotegory_card from "./Components/Cotegory/Cotegory_card.jsx";
import Card from "./Components/Card/Card.jsx";
import Result from "./Components/Result/Result.jsx";
import Box from "./Components/Box/Box.jsx";
import Blog from "./Components/Blog/Blog.jsx";
import Author from "./Components/Author/Author.jsx";
import logo from "./assets/logo.svg";
import tools from "./assets/examination_tools 1.svg";
import pay from "./assets/Payment.svg";
import sup from "./assets/Support.svg";
import fura from "./assets/Shipping.svg";
import ellipse1 from "./assets/Ellipse 4.svg";
import ellipse2 from "./assets/Ellipse 4 (1).svg";
import ellipse3 from "./assets/Ellipse 4 (3).svg";
import ellipse4 from "./assets/Ellipse 4 (4).svg";
import ellipse5 from "./assets/Ellipse 4 (5).svg";
import ellipse6 from "./assets/Ellipse 5.svg";
import ellipse7 from "./assets/Ellipse 5 (1).svg";
import pen from "./assets/PEN-SET 1.svg";
import notebook from "./assets/NOTEBOOK 1.svg";
import notebooks from "./assets/Notebooks 1.svg";
import pencil from "./assets/PEN PENCIL SET 1.svg";
import colors from "./assets/COLOR SET 1.svg";
import dairy from "./assets/DAIRY 1.svg";
import desk from "./assets/Desk Organizers 1.svg";
import planter from "./assets/planter 1.svg";
import case1 from "./assets/case 1.svg";
import journals from "./assets/journals 1.svg";
import accessories from "./assets/ACCESSORIES  1.svg";
import file from "./assets/FILE  1.svg";
import rectengle2 from "./assets/Rectangle 2.svg";
import rectengle3 from "./assets/Rectangle 2 (1).svg";
import rectengle4 from "./assets/Rectangle 2 (2).svg";

const App = () => {
  return (
    <div className="container">
      <header>
        <div className="logo">
          <img src={logo} alt="" />
        </div>
        <nav>
          <ul>
            <li>
              <a href="#">HOME</a>
            </li>
            <li>
              <a href="#">PRODUCTS</a>
            </li>
            <li>
              <a href="#">BEST DEALS</a>
            </li>
            <li>
              <a href="#">OFFERS</a>
            </li>
            <li>
              <a href="#">ABOUT US</a>
            </li>
            <li>
              <a href="#">CONTACT</a>
            </li>
          </ul>
          <div className="btns">
            <button>Sign Up</button>
            <button>Log in</button>
          </div>
        </nav>
      </header>
      <section className="sec-1">
        <div className="sec-1-text">
          <h1>START YOUR JOURNEY <br /> WITH OUR ACCESSORIES</h1>
          <button><b>SHOP NOW</b></button>
        </div>
        <img src={tools} alt="" />
      </section>
      <section className="sec-2">
        <Box img={fura} text="FREE SHIPPING" p_text="We're delighted to offer you the added convenience of Free Shipping on all your purchases." />
        <Box img={pay} text="SAFE PAYMENT" p_text="Your security and peace of mind are our top priorities. That's why we offer a range of safe and secure option." />
        <Box img={sup} text="SUPPORT" p_text="Customer satisfaction is at the core of ourvalues. We understand that exceptional support is paramount to a positive " />
      </section>
      <section className="sec-3">
        <div className="sec-3-head">
          <h3>CATEGORY</h3>
          <button>View all</button>
        </div>
        <div className="cote-cards">
          <Cotegory_card img={ellipse1} cote_text="Pen & Pencil" />
          <Cotegory_card img={ellipse2} cote_text="Paper & Notebook" />
          <Cotegory_card img={ellipse3} cote_text="PC Accessories" />
          <Cotegory_card img={ellipse4} cote_text="File & Folder" />
          <Cotegory_card img={ellipse5} cote_text="Desk Accessories" />
        </div>
      </section>
      <section className="sec-4">
        <div className="sec-4-head">
          <h3>POPULAR PRODUCT</h3>
          <button>View all</button>
        </div>
        <div className="cards">
          <Card img={pen} card_text="GIFT PEN SET" price="৳300.00 " button="Add to Cart" />
          <Card img={colors} card_text="GIFT PEN SET" price="৳300.00 " button="Add to Cart" />
          <Card img={pencil} card_text="GIFT PEN SET" price="৳300.00 " button="Add to Cart" />
          <Card img={notebook} card_text="NOTEBOOK SET" price="৳300.00 " button="Add to Cart" />
          <Card img={dairy} card_text="GIFT PEN SET" price="৳300.00 " button="Add to Cart" />
          <Card img={notebooks} card_text="GIFT PEN SET" price="৳300.00 " button="Add to Cart" />
          <Card img={desk} card_text="GIFT PEN SET" price="৳300.00 " button="Add to Cart" />
          <Card img={planter} card_text="GIFT PEN SET" price="৳300.00 " button="Add to Cart" />
          <Card img={case1} card_text="GIFT PEN SET" price="৳300.00 " button="Add to Cart" />
          <Card img={journals} card_text="GIFT PEN SET" price="৳300.00 " button="Add to Cart" />
          <Card img={accessories} card_text="GIFT PEN SET" price="৳300.00 " button="Add to Cart" />
          <Card img={file} card_text="GIFT PEN SET" price="৳300.00 " button="Add to Cart" />
        </div>
      </section>
      <section className="sec-5">
        <h2>INNOVATIVE SOLUTIONS, EXCEPTIONAL RESULTS</h2>
        <div className="results">
          <Result h4_text="SCHOOL SOLUTION" p_text="We understand the unique challenges faced by educational institutions, and we're here to provide holistic School Solutions that empower schools." button="Add to Cart" />
          <Result h4_text="SCHOOL SOLUTION" p_text="We understand the unique challenges faced by educational institutions, and we're here to provide holistic School Solutions that empower schools." button="Add to Cart" />
          <Result h4_text="SCHOOL SOLUTION" p_text="We understand the unique challenges faced by educational institutions, and we're here to provide holistic School Solutions that empower schools." button="Add to Cart" />
        </div>
      </section>
      <section className="sec-6">
        <h2>OUR BLOG</h2>
        <div className="blogs">
          <Blog img={rectengle2} blog_text="We Supplies the Best Accessoriesfor student " blog_p="We understand the unique challenges faced by edu cational institutions, and we're here to provide holistic School Solutions that empower schools.and we'rehere to provide holistic School Solutions that em-power schools...Read More" />
          <Blog img={rectengle3} blog_text="We Supplies the Best Accessoriesfor student " blog_p="We understand the unique challenges faced by edu cational institutions, and we're here to provide holistic School Solutions that empower schools.and we'rehere to provide holistic School Solutions that em-power schools...Read More" />
          <Blog img={rectengle4} blog_text="We Supplies the Best Accessoriesfor student " blog_p="We understand the unique challenges faced by edu cational institutions, and we're here to provide holistic School Solutions that empower schools.and we'rehere to provide holistic School Solutions that em-power schools...Read More" />
        </div>
      </section>
      <section className="sec-7">
        <h2>OUR CLIENT REVIEW</h2>
        <div className="authors">
          <Author img={ellipse6} author_name="Rumi Aktar" author_location="Dhaka,Bangladesh" author_stars="⭐⭐⭐⭐⭐" author_text="In a world where education transcends traditional boundaries, the role of educational accessories has become paramount in enhancing the learning experience. As an avid supporter of continuous learning, I recently explored a variety of educational accessories designed to complement the modern educational landscape." />
          <Author img={ellipse7} author_name="Sumi Aktar" author_location="Dhaka,Bangladesh" author_stars="⭐⭐⭐⭐⭐" author_text="In a world where education transcends traditional boundaries, the role of educational accessories has become paramount in enhancing the learning experience. As an avid supporter of continuous learning, I recently explored a variety of educational accessories designed to complement the modern educational landscape." />
        </div>
      </section>
      <footer>
        <div className="footer">
          <div className="company">
            <h2>COMPANY</h2>
            <h3>About Us</h3>
            <h3>Terms & Condition</h3>
          </div>
          <div className="gift">
            <h2>GIFT CARD</h2>
            <h3>Purchase Gif Card</h3>
            <h3>Gif Card FAQ</h3>
          </div>
          <div className="addres">
            <h2>ADDRESS</h2>
            <h3>Address: Mohammadpur,Dhaka</h3>
            <h3>Phone-+8801302234567</h3>
          </div>
          <div className="follow">
            <h2>FOLLOW US</h2>
            <h3>Linkedin</h3>
            <h3>Instagram</h3>
          </div>
        </div>
        <h2>@Copyright All Right Reserved By Rumi Aktar</h2>
      </footer>
    </div>
  );
};

export default App;
