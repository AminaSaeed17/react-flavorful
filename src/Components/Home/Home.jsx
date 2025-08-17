import React from 'react'
// import topView from  '../../assets/top-view-home.jpg'
import { Link, NavLink } from "react-router-dom";
import topView from '../../assets/production_ID_3769033.mp4'
import styleHome from './Home.module.css'

export default function Home() {
    return (
      <>
        <div className={`${styleHome.headerPage} vh-100`}>
          <video
            className={`${styleHome.heroVid} w-100 h-100`}
            autoPlay
            loop
            muted
            src={topView}
          ></video>
          <div className={styleHome.textContent}>
            <h1 className={styleHome.typewriter} style={{ "--chars": 17 }}>
              Delicious Recipes
            </h1>
            <Link to={"category"}>
              <button className="btn btn-outline-danger">Categories</button>
            </Link>
          </div>
        </div>
      </>
    );
}
