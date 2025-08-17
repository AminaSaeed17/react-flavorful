import React, { useEffect } from 'react'
import { Link, NavLink } from "react-router-dom";
import styleHome from "../Home/Home.module.css"
import styleCat from './Category.module.css'
import topViewCat from "../../assets/top-view-category.jpg";
import axios from "axios";
import { useState } from 'react';


export default function Category() {
    const [products, setproducts] = useState([]);
    const [search, setsearch] = useState('');
    async function getRecipes(recipe = 'pizza') {
        let {
          data: { recipes },
        } = await axios.get(
          `https://forkify-api.herokuapp.com/api/search?q=${recipe}`
        );
        console.log(recipes);
        setproducts(recipes);
  }
  function handelSearch() {
    getRecipes(search)
    setproducts([]);
  }
    useEffect(() => {
        getRecipes();
    }, [])
    return (
      <>
        <section className={`${styleHome.headerPage} vh-100`}>
          <img
            className={`${styleHome.heroVid} w-100 h-100`}
            src={topViewCat}
          />
          <div className={styleHome.textContent}>
            <h1 className={styleHome.typewriter} style={{ "--chars": 15 }}>
              Our Categories
            </h1>
          </div>
        </section>
        <section className={`${styleCat.contCat} container mt-4`}>
          <h1 className={`text-center fw-bold`}>Categories</h1>
          <div className={`${styleCat.line}`}></div>
          <div className="search d-flex mb-5">
            <input
              className="form-control w-25"
              id="exampleDataList"
              placeholder="Type to search..."
              value={search}
              onChange={(e) => setsearch(e.target.value)}
            />
            <button onClick={() => handelSearch()} className="btn btn-danger">
              Search
            </button>
          </div>
          {products.length == 0 ? (
            <div className={styleCat.loadCont}>
              <span className={`${styleCat.loader}`}></span>
            </div>
          ) : (
            <div className="row g-4">
              {products.map((product, index) => (
                <div key={index} className="col-md-3">
                  <div className="card">
                    <img
                      height={"200px"}
                      className="w-100"
                      src={product.image_url}
                      alt=""
                    />
                    <div className="textContent p-2">
                      <h2 className="text-center">
                        {product.title.split(" ", 2).join(" ")}
                      </h2>
                      <a
                        className="btn w-100 btn-outline-danger"
                        href={product.source_url}
                        target="_blank"
                      >
                        View Recipe
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </>
    );
}
