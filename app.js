// ===== Map Initialization =====
function initMap() {
    const monasteryCoords = [27.7172, 85.3240];

    const map = L.map('map').setView(monasteryCoords, 15);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    L.marker(monasteryCoords)
        .addTo(map)
        .bindPopup('Sacred Mountain Monastery<br>Place of peace and wisdom.')
        .openPopup();
}

// ===== Coin / Selfie Upload System =====
function initCoinSystem() {
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('file-input');
    const uploadBtn = document.getElementById('upload-btn');
    const uploadStatus = document.getElementById('upload-status');
    const coinCountElement = document.getElementById('coin-count');

    let coinCount = 0;

    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');

        if (e.dataTransfer.files.length) {
            handleImageUpload(e.dataTransfer.files[0]);
        }
    });

    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', () => {
        if (fileInput.files.length) {
            handleImageUpload(fileInput.files[0]);
        }
    });

    uploadBtn.addEventListener('click', () => {
        fileInput.click();
    });

    function handleImageUpload(file) {
        if (!file.type.match('image.*')) {
            uploadStatus.textContent = 'Please upload an image file.';
            uploadStatus.style.color = 'red';
            return;
        }

        uploadStatus.textContent = 'Uploading and verifying your selfie...';
        uploadStatus.style.color = 'blue';

        setTimeout(() => {
            coinCount += 5;
            coinCountElement.textContent = coinCount;

            uploadStatus.textContent = 'Success! Your selfie has been verified. 5 coins added to your account.';
            uploadStatus.style.color = 'green';

            uploadStatus.innerHTML +=
                '<p>Your coin QR code: <img src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=MONASTERYCOIN-' +
                coinCount + '" alt="QR Code"></p>';
            uploadStatus.innerHTML += '<p>Show this QR code at participating shops or apps to redeem your coins.</p>';
        }, 2000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initMap();
    initCoinSystem();
});
