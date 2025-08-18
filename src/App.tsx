import { Route, Routes } from "react-router";

import Header from "./components/Header";
import AuthLayout from "./pages/auth/layout";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ProtectedComponent from "./components/Protected";
import RentalList from "./pages/rental/RentalList";

function App() {
  return (
    <div className="flex flex-col h-full">
      <Header />
      <main className="flex-1 bg-gray-100 px-32 py-4">
        <Routes>
          <Route element={<AuthLayout />}>
            <Route
              path="/login"
              element={<Login />}
            />
            <Route
              path="/register"
              element={<Register />}
            />
          </Route>
          <Route element={<ProtectedComponent />}>
            <Route
              path="/rentals"
              element={<RentalList />}
            />
          </Route>
        </Routes>
      </main>
      <footer className="bg-gray-300 p-4 px-10 py-4">Footer</footer>
    </div>
  );
}

export default App;
