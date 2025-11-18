const form = document.querySelector("#contact-form");
const qrContainer = document.querySelector("#qr-preview");
let qrCode;

const normalize = (value = "") => value.trim();

const buildVCard = (data) => {
  const firstName = normalize(data.get("firstName"));
  const lastName = normalize(data.get("lastName"));
  const fullName = [firstName, lastName].filter(Boolean).join(" ");

  const organization = normalize(data.get("organization"));
  const role = normalize(data.get("role"));
  const email = normalize(data.get("email"));
  const phone = normalize(data.get("phone"));
  const address = normalize(data.get("address"));

  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${fullName}`,
    `N:${lastName};${firstName};;;`,
    organization ? `ORG:${organization}` : "",
    role ? `TITLE:${role}` : "",
    email ? `EMAIL;TYPE=INTERNET:${email}` : "",
    phone ? `TEL;TYPE=CELL:${phone}` : "",
    address ? `ADR;TYPE=HOME:;;${address};;;;` : "",
    "END:VCARD",
  ]
    .filter(Boolean)
    .join("\n");
};

const renderQr = (text) => {
  qrContainer.innerHTML = "";

  if (!qrCode) {
    qrCode = new QRCode(qrContainer, {
      text,
      width: 256,
      height: 256,
      correctLevel: QRCode.CorrectLevel.M,
      colorDark: "#111827",
      colorLight: "#ffffff",
    });
    return;
  }

  qrCode.clear();
  qrCode.makeCode(text);
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const vcard = buildVCard(formData);
  renderQr(vcard);

  qrContainer.classList.add("has-qr");
});

