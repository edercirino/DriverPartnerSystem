import React, { useState } from "react";

function FormCustomer() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhoneNumber, setCustomerPhoneNumber] = useState("");

  const handleAskAddress = () => {
    const messageToAskAddress = `Olá ${customerName}. Sou entregador Shopee.

Seu endereço está *INCOMPLETO*, Para seguir com sua entrega preciso que informe a *QUADRA* e *LOTE*, por favor.
      
Fico no aguardo, obrigado.`;

    const encodedMessage = encodeURIComponent(messageToAskAddress);

    window.open(
      "http://wa.me/55" + customerPhoneNumber + "?text=" + encodedMessage
    );
  };

  const handleAskLocation = () => {
    const messageToAskLocation = `Olá ${customerName}.
    
Aqui é entregador Shopee. Não consegui localizar seu endereço no mapa.

Pode me mandar a *LOCALIZAÇÃO*, por favor?`;

    const encodedMessage = encodeURIComponent(messageToAskLocation);

    window.open(
      "http://wa.me/55" + customerPhoneNumber + "?text=" + encodedMessage
    );
  };

  const handleOpenChat = () => {
    window.open("http://wa.me/55" + customerPhoneNumber);
  };

  const handleClear = () => {
    setCustomerName("");
    setCustomerPhoneNumber("");
  };

  return (
    <div className="pt-2 text-center">
      <input
        type="text"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        placeholder="Nome do Comprador"
        className="input block mx-auto"
      />
      <input
        type="tel"
        value={customerPhoneNumber}
        onChange={(e) => setCustomerPhoneNumber(e.target.value)}
        placeholder="Telefone do Comprador"
        className="input block mx-auto"
      />

      <div className="pt-2 grid grid-cols-2 gap-4 w-64 mx-auto">
        <button
          className="button block mx-auto text-white mb-2 py-2 px-4 h-16 w-full"
          onClick={handleAskAddress}
        >
          Solicitar Endereço
        </button>
        <button
          className="button block mx-auto text-white mb-2 h-16 w-full"
          onClick={handleAskLocation}
        >
          Solicitar Localização
        </button>
        <button
          className="button block mx-auto text-white mb-2 h-16 w-full"
          onClick={handleOpenChat}
        >
          Abrir Conversa
        </button>
        <button
          className="button block mx-auto text-white mb-2 h-16 w-full bg-red-600"
          onClick={handleClear}
        >
          Limpar Campos
        </button>
      </div>
    </div>
  );
}

export default FormCustomer;
