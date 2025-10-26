# 📦 Driver System Message Generator

A simple and efficient web application built with **React**, **Vite**, and **TailwindCSS**, designed to help logistics and delivery professionals send structured WhatsApp messages to customers about deliveries (PNR follow-ups).

The app allows users to fill out delivery details and automatically generate personalized WhatsApp messages for customer communication, including first contact and PNR treatment scenarios.

---

## 🚀 Features

- 📄 Input name and phone number(to get in touch with structured messages)
- 🔁 Buttons for:
  - Ask address name
  - Ask localtion address
  - Open chat
  - Clear Form

📅 Fill in delivery details (customer name, phone, address, package code, date, time, receiver name)
- 💬 Generate formatted WhatsApp messages automatically
- 🔁 Buttons for:
  - First Contact message
  - Treat PNR message
  - Clear Form
  - Go Back
- ✨ Messages include line breaks and bold text for better readability on WhatsApp
- 🎨 Fully styled with TailwindCSS

---

## 🧠 Tech Stack

- **React** — Frontend library
- **Vite** — Fast build tool for React
- **TailwindCSS** — Utility-first CSS framework
- **JavaScript (ES6+)**

---

## 🧩 Project Structure

- src/
    - components
      - FormCustomer.jsx # Main form with inputs and buttons to get in touch with buyer
      - ButtonPnr.jsx # Button to access PNR form
      - FormPnr.jsx # Main form component with inputs and buttons
- pages/
    - PnrPage.jsx # Page containing the PNR form and back button
- App.jsx # Main page
- main.jsx # Application entry point

---

## 🧾 Example Message Templates

### 🟢 First Contact Message
Hello John Oliver, how are you?

On _11/09/2025_ at _14:30_, a delivery (package code: _123456_) was made to the address on the package (_123 Main St._), and it was received by _Jane Oliver_.
Even though the delivery was completed, it appears that you haven’t received your order. What happened?


### 🟠 Treat PNR Message
Hello _John Oliver_,
I would like to confirm that your delivery _123456_ made on _11/09/2025_ at _14:30_ went as expected.

Could you please confirm if the package was received by _Jane Oliver_?

Please reply with a document for verification (ID or CPF).

- Send **1**: If you have already received your order
- Send **2**: If received with any issues — please specify
- Send **3**: Not received

Thank you for your response!

---

## ⚙️ Installation & Setup

1. **Clone the repository:**
   ```
   git clone git@github.com:edercirino/DriverPartnerSystem.git
   ```
   
2. **Navigate to the project folder**:
   
    ```
    cd driver-partner-system
    ```

3. **Install dependencies:**
    ```
    npm install
    ```
4. **Start the development server:**
    ```
    npm run dev
    ```
5. **Access the app:**
    ```
    http://localhost:5173/
    ```

🧹 Clear Form Feature

Click the "Clear" button to reset all input fields and start over.

🔄 How Messages Are Sent

Messages are automatically opened in **WhatsApp Web** using:

  ```
  window.open("https://wa.me/55" + customerPhoneNumber + "?text=" + encodedMessage);

  ```
Line breaks (\n) and special characters are properly encoded for readability.

--- 

### 💡Future Improvements

✅ Add field validation

✅ Integrate with a backend API for message history

✅ Add dark/light theme toggle

✅ Store last used customer data locally

---

#### 👨‍💻 Author

Eder Cirino
Fullstack Developer (Ruby on Rails | React)
[LinkedIn](https://www.linkedin.com/in/edercirino-rubyonrails/)