import "./App.css";
import Layout from "./component/HOC/Layout.jsx";
import { Home, About, Service, ContactUs } from "./component/Index.jsx";
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout/>}>
      <Route path="/" element={<Home/>}/>
      <Route path="about" element={<About/>}/>
      <Route path="service" element={<Service/>}/>
      <Route path="contactUs" element={<ContactUs/>}/>
    </Route>
  )
)

function App() {
  return (
    <>
      <RouterProvider router={router} />
      
    </>
  );
}

export default App;
