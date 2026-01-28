import { Routes, Route } from "react-router-dom";

import Hero from "./components/Hero"
import Product from "./pages/Product"
import ForEnterprise from "./pages/ForEnterprise"
import Company from "./pages/Company";
import KnowledgeBank from "./pages/KnowledgeBank";
import Api from "./pages/Api";
import Dashboard from "./components/Dashboard";
import TripView from "./components/TripView";


function App() {
  return (
    <>
     <Hero />
    <Dashboard />
    <TripView />
    
  </>
  )
}

export default App;
