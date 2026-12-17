import { BrowserRouter, Route, Routes } from "react-router";

import { Layout } from "./pages/layout";
import { PageRequests } from "./pages/page-requests";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<PageRequests />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
