import React from "react";
import styleHome from "../Home/Home.module.css";
import topViewNot from '../../assets/top-view-notfound.jpg'
export default function NotFound() {
    return (
      <>
        <section className={`${styleHome.headerPage} vh-100`}>
          <img
            className={`${styleHome.heroVid} w-100 h-100`}
            src={topViewNot}
          />
          <div className={styleHome.textContent}>
            <h1 className={styleHome.typewriter} style={{ "--chars": 10 }}>
              Not Found
            </h1>
            <p className="fw-bold fs-5">This page doesn’t exist.</p>
          </div>
        </section>
      </>
    );
}
