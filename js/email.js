emailjs.init(window.env.EMAILJS_PUBLIC_KEY);

document
  .getElementById("form-contact")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = {
      subject: document.getElementById("subject").value,
      name: document.getElementById("name").value,
      message: document.getElementById("message").value,
      email: document.getElementById("email").value,
    };
    const serviceID = window.env.EMAILJS_SERVICE_ID;
    const templateID = window.env.EMAILJS_TEMPLATE_ID;
    const submitButton = document.getElementById("submit-button");
    submitButton.textContent = "Enviando...";
    submitButton.disabled = true;

    emailjs
      .send(serviceID, templateID, formData)
      .then(() => {
        Toastify({
          text: "Email enviado com sucesso!",
          duration: 3000,
          gravity: "top",
          position: "right",
          style: {
            background: "linear-gradient(to right, #00b09b, #96c93d)",
          },
        }).showToast();

        document.getElementById("form-contact").reset();
      })
      .catch((error) => {
        Toastify({
          text: "Erro ao enviar email!",
          duration: 3000,
          gravity: "top",
          position: "right",
          style: {
            background: "linear-gradient(to right, #ff0000, #ff9900)",
          },
        }).showToast();
      })
      .finally(() => {
        submitButton.textContent = "Enviar";
        submitButton.disabled = false;
      });
  });
