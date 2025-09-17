import React from "react";
import Title from "./components/Title";
import SubTitle from "./components/SubTitle";
import FormCustomer from "./components/FormCustomer";
import Button from "./components/Button";
import ButtonPnr from "./components/ButtonPnr";
import PnrPage from "./Pages/PnrPage";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <div className="bg-[#EE4D2D] min-h-screen flex flex-col items-center justify-start">
              <Title />
              <SubTitle />
              <FormCustomer />
              <Button />
              <ButtonPnr />
            </div>
          }
        />
        <Route path="/pnr" element={<PnrPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
