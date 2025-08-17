import React from 'react'
import styleHome from "../Home/Home.module.css";
import styleCat from "../Categories/Category.module.css";
import topviewabout from '../../assets/top-view-about.jpg'

export default function About() {
    return (
      <>
        <section className={`${styleHome.headerPage} vh-100`}>
          <img
            className={`${styleHome.heroVid} w-100 h-100`}
            src={topviewabout}
          />
          <div className={styleHome.textContent}>
            <h1 className={styleHome.typewriter} style={{ "--chars": 9 }}>
              About Us
            </h1>
            <p className="fw-bold fs-5">Welcome to Delicious Recipes!</p>
          </div>
        </section>
        <section className={`${styleCat.contCat} container my-4`}>
          <h1 className={`text-center fw-bold`}>About Us</h1>
          <div className={`${styleCat.line}`}></div>
          <div className="content">
            <p>
              We created this platform to bring together the tastiest and most
              inspiring recipes from around the world — all in one place. Our
              goal is to make cooking simple, fun, and accessible for everyone.
            </p>
            <div className="mission">
              <h4 className='fw-bold'>Our Mission</h4>
              <p>
                To provide a wide variety of recipes with clear steps, so anyone
                can cook confidently and enjoy the process.
              </p>
            </div>
            <div className="vision">
              <h4 className='fw-bold'>Our Vision</h4>
              <p>
                To become a trusted cooking companion for food lovers
                everywhere, making every meal an opportunity to share joy and
                creativity.
              </p>
            </div>
            <div>
              <h4 className='fw-bold'>Why Choose Us?</h4>
              <p>Easy search by category or ingredients. Tried-and-tested</p>
              <p>
                recipes. International cuisines in one platform. Fresh content
              </p>
              <p className='mb-4'>and continuous updates.</p>
              <p>
                At Delicious Recipes, we believe that food is not just about
                eating — it’s about love, sharing, and creating moments to
                remember. We’re passionate about making your cooking journey
                easier and more enjoyable.
              </p>
            </div>
          </div>
        </section>
      </>
    );
}
