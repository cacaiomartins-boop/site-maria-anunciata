import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import ThemePage from "./pages/ThemePage";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";

/** As rotas do site (o navegador usa BrowserRouter; o build usa StaticRouter para gerar o HTML). */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="terapia/:slug" element={<ThemePage />} />
        <Route path="privacidade" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
