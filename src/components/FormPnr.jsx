import React, { useState } from "react";

function FormPnr() {
  const [deliveryName, setDeliveryName] = useState("");
  const [customerPhoneNumber, setCustomerPhoneNumber] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [packageCode, setPackageCode] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");
  const [receiverName, setReceiverName] = useState("");

  const handleFirstContact = () => {
    const messageFirstContact = `Olá ${deliveryName}, tudo bem? No dia ${deliveryDate} às
      ${deliveryTime} foi feita uma entrega (código do pacote: ${packageCode}) no endereço que foi informado no pacote
      (${deliveryAddress}) E foi recebido pelo ${receiverName}. Mesmo com a entrega
      realizada, apareceu para mim que você não recebeu a sua encomenda, o que
      houve?`;

    alert(messageFirstContact);
  };

  const handleTreatPnr = () => {
    const messageTreatPnr = `Olá, *${deliveryName}*.
Gostaria de confirmar a sua entrega do pedido *${packageCode}* realizado dia *${deliveryDate}* às *${deliveryTime}* ocorreu como esperado.

Você poderia confirmar se o pacote foi recebido pelo *${receiverName}*, por favor ? 

Confirme a msg com um documento por gentileza: RG ou CPF

Envie *1*: Se já recebeu o seu pedido 

Envie *2*: Se recebeu com alguma divergência e qual seria? 

Envie *3*: Não recebido 

Obrigada pela resposta!`;

    alert(messageTreatPnr);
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
        type="number"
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
        onChange={(e) => setReceiverName(e.name.value)}
        className="input block mx-auto"
      />

      <button>Limpar</button>

      <button onClick={handleFirstContact}>Primeiro contato</button>

      <button onClick={handleTreatPnr}>Tratar PNR</button>
    </div>
  );
}

export default FormPnr;
