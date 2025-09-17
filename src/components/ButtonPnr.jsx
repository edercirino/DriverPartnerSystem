import FormPnr from "./FormPnr";
import { useNavigate } from "react-router-dom";

function ButtonPnr() {
  const navigate = useNavigate();

  return (
    <div className=" mx-auto h-16 w-40 block mt-2 py-2 px-4">
      <button
        onClick={() => navigate("/pnr")}
        className="button text-white w-full"
      >
        Abrir Formulário PNR
      </button>
    </div>
  );
}

export default ButtonPnr;
