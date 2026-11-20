import { Route, Routes, BrowserRouter } from "react-router-dom";
import Shell from "./components/Shell";
import AssetsPage from "./pages/AssetsPage";
import BookPage from "./pages/BookPage";
import Home from "./pages/Home";
import ManagePage from "./pages/ManagePage";
import SpecPage from "./pages/SpecPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Shell />}>
          <Route path="/" element={<Home />} />
          <Route path="/assets" element={<AssetsPage />} />
          <Route path="/spec" element={<SpecPage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/sitting" element={<ManagePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
