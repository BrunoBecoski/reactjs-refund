import { BrowserRouter, Route, Routes } from "react-router";

import { Layout } from "./pages/layout";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<></>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
