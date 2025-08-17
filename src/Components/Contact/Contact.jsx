import React from 'react'
import styleHome from "../Home/Home.module.css";
import styleCat from "../Categories/Category.module.css";
import toviewcontact from '../../assets/top-view-contact.jpg'

export default function Contact() {
    return (
      <>
        <section className={`${styleHome.headerPage} vh-100`}>
          <img
            className={`${styleHome.heroVid} w-100 h-100`}
            src={toviewcontact}
          />
          <div className={styleHome.textContent}>
            <h1 className={styleHome.typewriter} style={{ "--chars": 7 }}>
              Say Hi
            </h1>
            <p className="fw-bold fs-5">
              We are happy to get in touch with you
            </p>
          </div>
        </section>
        <section className={`${styleCat.contCat} container mt-4`}>
          <h1 className={`text-center fw-bold`}>Contact Us</h1>
          <div className={`${styleCat.line}`}></div>
          <form className={`w-50 m-auto my-5`} action="#">
            <h2 className="text-center fw-bold mb-5">Leave a message</h2>
            <div className="d-flex justify-content-between">
              <div className="mb-3">
                <label
                  htmlFor="exampleFormControlInput1"
                  className="form-label"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="exampleFormControlInput1"
                  placeholder="Your Name"
                />
              </div>
              <div className="mb-3">
                <label
                  htmlFor="exampleFormControlInput1"
                  className="form-label"
                >
                  Phone Number
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="exampleFormControlInput1"
                  placeholder="123-456-7890"
                />
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="exampleFormControlInput1" className="form-label">
                Email
              </label>
              <input
                type="email"
                className="form-control"
                id="exampleFormControlInput1"
                placeholder="Your Email"
              />
            </div>
            <div class="mb-3">
              <label for="exampleFormControlTextarea1" class="form-label">
                Message
              </label>
              <textarea
                class="form-control"
                id="exampleFormControlTextarea1"
                rows="5"
                placeholder="Your Message"
              ></textarea>
            </div>
            <button className="btn btn-dark text-light px-5">SEND</button>
          </form>
        </section>
      </>
    );
}
