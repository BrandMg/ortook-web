import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Productos from "./pages/Productos";
import Personalizacion from "./pages/Personalizacion";
import Blog from "./pages/Blog";
import Contacto from "./pages/Contacto";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="productos" element={<Productos />} />
        <Route path="personaliza" element={<Personalizacion />} />
        <Route path="blog" element={<Blog />} />
        <Route path="contacto" element={<Contacto />} />
      </Route>
    </Routes>
  );
}
