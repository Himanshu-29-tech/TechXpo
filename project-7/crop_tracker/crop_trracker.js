const cropList = document.getElementById('cropList');
const addCropBtn = document.getElementById('addCropBtn');
const cropNameInput = document.getElementById('cropName');
const productionQtyInput = document.getElementById('productionQty');

const cropData = [];

addCropBtn.addEventListener('click', () => {
    const name = cropNameInput.value.trim();
    const qty = parseFloat(productionQtyInput.value);

    if (!name) {
        alert('Please enter a crop name');
        return;
    }
    if (isNaN(qty) || qty <= 0) {
        alert('Please enter a valid production quantity');
        return;
    }

    cropData.push({ name: name, quantity: qty });
    renderCrops();

    cropNameInput.value = '';
    productionQtyInput.value = '';
});

function renderCrops() {
    cropList.innerHTML = '';
    cropData.forEach(crop => {
        const div = document.createElement('div');
        div.className = 'crop-item';
        div.textContent = `${crop.name} - ${crop.quantity} kg`;
        cropList.appendChild(div);
    });
}