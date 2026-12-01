import { BrowserRouter, Route, Routes } from "react-router";
import MainLayout from "./layout/MainLayout";
import HomePage from "./pages/homePage/Home";
import SmoothScroll from "./utils/scrolls/SmoothScroll";
import BlogsPage from "./pages/blogs/Blogs";
import ProductsPage from "./pages/productsPage/Products";

const App = () => {

  return (
    <>
    <SmoothScroll />
      <MainLayout>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/products" element={<ProductsPage />} />
          </Routes>
        </BrowserRouter>
      </MainLayout>
    </>
  );
};

export default App;
