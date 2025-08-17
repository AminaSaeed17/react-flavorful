import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import '@fortawesome/fontawesome-free/css/all.min.css'
import { createHashRouter, RouterProvider } from "react-router-dom";
import About from './Components/About/About'
import Category from './Components/Categories/Category'
import Contact from './Components/Contact/Contact'
import Home from './Components/Home/Home'
import Layout from './Components/Layout/Layout';
import NotFound from './Components/NotFound/NotFound';

function App() {
  let router = createHashRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: "category", element: <Category /> },
        { path: "contact", element: <Contact /> },
        { path: "about", element: <About /> },
        { path: "*", element: <NotFound /> },
      ],
    },
    { path: "*", element: <NotFound /> },
  ]);
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
