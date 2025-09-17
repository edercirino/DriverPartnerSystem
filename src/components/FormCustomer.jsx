import React from "react";

function FormCustomer() {
  return (
    <div className="pt-2 text-center">
      <input
        type="text"
        name="customerName"
        id="customerName"
        placeholder="Nome do Comprador"
        className="input block mx-auto"
      />
      <input
        type="tel"
        name="customerPhoneNumber"
        id="customerPhoneNumber"
        placeholder="Telefone do Comprador"
        className="input block mx-auto"
      />
    </div>
  );
}

export default FormCustomer;
