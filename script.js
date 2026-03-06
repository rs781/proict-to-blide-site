// Bulk Order Calculator
function calculateBulk() {
    const quantity = parseInt(document.getElementById('quantity').value);
    const unitPrice = parseFloat(document.getElementById('unit-price').value);
    if (quantity > 0 && unitPrice > 0) {
        const total = quantity * unitPrice;
        document.getElementById('bulk-result').textContent = `Total for ${quantity} carts: $${total.toFixed(2)}`;
    } else {
        document.getElementById('bulk-result').textContent = 'Please enter valid values.';
    }
}

// Depreciation Calculator
function calculateDepreciation() {
    const initialPrice = parseFloat(document.getElementById('initial-price').value);
    const years = parseInt(document.getElementById('years').value);
    const rate = parseFloat(document.getElementById('depreciation-rate').value) / 100;
    if (initialPrice > 0 && years > 0 && rate >= 0) {
        const finalValue = initialPrice * Math.pow(1 - rate, years);
        document.getElementById('depreciation-result').textContent = `Value after ${years} years: $${finalValue.toFixed(2)}`;
    } else {
        document.getElementById('depreciation-result').textContent = 'Please enter valid values.';
    }
}

// Price Comparison
function comparePrices() {
    const sportsPrice = parseFloat(document.getElementById('sports-price').value);
    const cybexPrice = parseFloat(document.getElementById('cybex-price').value);
    if (sportsPrice > 0 && cybexPrice > 0) {
        const difference = sportsPrice - cybexPrice;
        const cheaper = difference > 0 ? 'Cybex' : difference < 0 ? 'Sports Line' : 'Equal';
        document.getElementById('comparison-result').textContent = `Difference: $${Math.abs(difference).toFixed(2)} (${cheaper} is cheaper)`;
    } else {
        document.getElementById('comparison-result').textContent = 'Please enter valid prices.';
    }
}