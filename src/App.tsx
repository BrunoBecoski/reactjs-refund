import { BrowserRouter, Route, Routes } from "react-router";

import { Layout } from "./pages/layout";
import { PageRefundsList } from "./pages/page-refunds-list";
import { PageRefundCreate } from "./pages/page-refund-create";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<PageRefundsList />} />
          <Route path="/create" element={<PageRefundCreate />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
