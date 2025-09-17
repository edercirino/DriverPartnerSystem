import React from "react";
import { Link } from "react-router-dom";
import FormPnr from "../components/FormPnr";

function PnrPage() {
  return (
    <div className="min-h-screen bg-[#EE4D2D] flex flex-col items-center justify-start p-6">
      <h1 className="text-3xl font-bold mb-4 text-white">Formulário PNR</h1>

      <div className="w-full max-w-md">
        <FormPnr />
      </div>

      <div className="w-full max-w-md">
        <Link
          to="/"
          className="button block mx-auto text-white mb-2 px-3 py-2 h-10 w-full max-w-md text-center"
        >
          Voltar
        </Link>
      </div>
    </div>
  );
}

export default PnrPage;
