import React, { useState } from "react";

function FormPnr() {
  const [deliveryName, setDeliveryName] = useState("");
  const [customerPhoneNumber, setCustomerPhoneNumber] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [packageCode, setPackageCode] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");
  const [receiverName, setReceiverName] = useState("");
  const [year, month, day] = deliveryDate.split("-");
  const formattedDate = `${day}/${month}/${year}`;

  const handleFirstContact = () => {
    const messageFirstContact = `Olá *${deliveryName}*, tudo bem?

    No dia *${formattedDate}* às *${deliveryTime}* foi feita uma entrega (código do pacote: *${packageCode}*) no endereço que foi informado no pacote(*${deliveryAddress}*) e foi recebido pelo(a) *${receiverName}*.
    
    Mesmo com a entrega realizada, apareceu para mim que você não recebeu a sua encomenda, o que houve?`;

    const encodedMessage = encodeURIComponent(messageFirstContact);

    window.open(
      "http://wa.me/55" + customerPhoneNumber + "?text=" + encodedMessage
    );
  };

  const handleTreatPnr = () => {
    const messageTreatPnr = `Olá, *${deliveryName}*.
Gostaria de confirmar a sua entrega do pedido *${packageCode}* realizado dia *${formattedDate}* às *${deliveryTime}* ocorreu como esperado.

Você poderia confirmar se o pacote foi recebido pelo *${receiverName}*, por favor ? 

Confirme a mensagem com um documento por gentileza: RG ou CPF

Envie *1*: Se já recebeu o seu pedido 

Envie *2*: Se recebeu com alguma divergência e qual seria? 

Envie *3*: Não recebido 

Obrigada pela resposta!`;

    const encodedMessage = encodeURIComponent(messageTreatPnr);
    window.open(
      "http://wa.me/55" + customerPhoneNumber + "?text=" + encodedMessage
    );
  };

  const handleClear = () => {
    setDeliveryName("");
    setDeliveryAddress("");
    setCustomerPhoneNumber("");
    setDeliveryAddress("");
    setPackageCode("");
    setDeliveryDate("");
    setDeliveryTime("");
    setReceiverName("");
  };

  return (
    <div>
      <input
        type="text"
        value={deliveryName}
        onChange={(e) => setDeliveryName(e.target.value)}
        placeholder="Nome do Comprador"
        className="input block mx-auto"
      />
      <input
        type="tel"
        placeholder="Telefone do comprador"
        value={customerPhoneNumber}
        onChange={(e) => setCustomerPhoneNumber(e.target.value)}
        className="input block mx-auto"
      />
      <input
        type="text"
        placeholder="Endereço de Entrega"
        value={deliveryAddress}
        onChange={(e) => setDeliveryAddress(e.target.value)}
        className="input block mx-auto"
      />
      <input
        type="text"
        placeholder="Código do pacote"
        value={packageCode}
        onChange={(e) => setPackageCode(e.target.value)}
        className="input block mx-auto"
      />
      <input
        type="date"
        placeholder="Data de Entrega"
        value={deliveryDate}
        onChange={(e) => setDeliveryDate(e.target.value)}
        className="input block mx-auto"
      />
      <input
        type="time"
        placeholder="Hora da entrega"
        value={deliveryTime}
        onChange={(e) => setDeliveryTime(e.target.value)}
        className="input block mx-auto"
      />
      <input
        type="text"
        placeholder="Nome do Recebedor"
        value={receiverName}
        onChange={(e) => setReceiverName(e.target.value)}
        className="input block mx-auto"
      />

      <button
        onClick={handleFirstContact}
        className="button block mx-auto text-white mb-2 mt-2 h-10 w-full"
      >
        Primeiro contato
      </button>

      <button
        className="button block mx-auto text-white mb-2 h-10 w-full"
        onClick={handleTreatPnr}
      >
        Tratar PNR
      </button>

      <button
        className="button block mx-auto text-white bg-red-600 mb-2 h-10 w-full"
        onClick={handleClear}
      >
        Limpar
      </button>
    </div>
  );
}

export default FormPnr;
