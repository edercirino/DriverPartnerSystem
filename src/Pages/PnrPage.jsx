import React from "react";
import { Link } from "react-router-dom";
import FormPnr from "../components/FormPnr";

function PnrPage() {
  return (
    <div className="min-h-screen bg-[#EE4D2D] flex flex-col items-center justify-start p-6">
      <h1 className="text-2xl font-bold mb-4 text-white">Formulário PNR</h1>
      <FormPnr />
      <Link
        to="/"
        className="mt-4 px-4 py-2 rounded bg-gray 200 hover:bg-gray-300"
      >
        Voltar
      </Link>
    </div>
  );
}

export default PnrPage;
