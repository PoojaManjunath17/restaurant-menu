import "./App.css";
import Header from "./components/Header/Header";
import SearchBar from "./components/SearchBar/SearchBar";
import Categories from "./components/Categories/Categories";
import Product from "./components/Products/Product";
import Cart from "./components/Cart/Cart";

function App() {
  return (
    <>
      <Header />
      <SearchBar />
      <Categories />

      <div className="main-container">
        <Product />
        <Cart />
      </div>
    </>
  );
}

export default App;