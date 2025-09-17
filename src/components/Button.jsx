import React from "react";

function Buttons() {
  return (
    <div className="pt-2 grid grid-cols-2 gap-4 w-64 mx-auto">
      <button className="button block mx-auto text-white mb-2 py-2 px-4 h-16 w-full">
        Solicitar Endereço
      </button>
      <button className="button block mx-auto text-white mb-2 h-16 w-full">
        Solicitar Localização
      </button>
      <button className="button block mx-auto text-white mb-2 h-16 w-full">
        Abir Conversa
      </button>
      <button className="button block mx-auto text-white mb-2 h-16 w-full bg-red-600">
        Limpar Campos
      </button>
    </div>
  );
}

export default Buttons;
