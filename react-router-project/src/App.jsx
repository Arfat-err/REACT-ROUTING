import React from "react";
import { BrowserRouter, Routes, Route, createBrowserRouter, RouterProvider,} from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import NavBar from "./components/NavBar";
import MockTest from "./components/MockTest";
import Reports from "./components/Reports";
import Courses from "./components/Courses";
import NotFound from "./components/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div>
        <NavBar />
        <Home />
      </div>
    ),
  },
  {
    path: "/about",
    element: (
      <div>
        {" "}
        <NavBar /> <About />
      </div>
    ),
  },
  {
    path: "/contact",
    element: (
      <div>
        <NavBar />
        <Contact />
      </div>
    ),
    children: [
      {
        path: "courses",
        element: (
          <div>
            <Courses />
          </div>
        ),
      },
      {
        path: "mock-test",
        element: (
          <div>
            <MockTest />
          </div>
        ),
      },
      {
        path: "reports",
        element: (
          <div>
            <Reports />
          </div>
        ),
      },
    ],
  },
  {path: "*", element: <div><NotFound/></div>},
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
