const qrInput = document.getElementById("qr-input");
const generateBtn = document.getElementById("generate-btn");
const qrImg = document.getElementById("qr-img");
const qrBox = document.getElementById("qr-box");

generateBtn.addEventListener("click", () => {
    let qrValue = qrInput.value.trim();
    
    // Pag-check kung may laman ang input
    if (!qrValue) {
        alert("Paki-lagay muna ang text o URL!");
        return;
    }

    generateBtn.innerText = "Generating QR Code...";

    // API URL para sa pag-generate ng QR image
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrValue)}`;

    // Lalabas ang QR box kapag natapos nang ma-download ang image
    qrImg.addEventListener("load", () => {
        qrBox.classList.add("active");
        generateBtn.innerText = "Generate QR Code";
    });
});

// Mawawala ang QR code kapag binura ang input text
qrInput.addEventListener("keyup", () => {
    if (!qrInput.value.trim()) {
        qrBox.classList.remove("active");
    }
});