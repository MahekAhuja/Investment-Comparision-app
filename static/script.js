// Sample bank data (can be extended)
const banks = [
    { name: "HDFC Bank", rate: 10 },
    { name: "SBI Bank", rate: 12 },
    { name: "ICICI Bank", rate: 11 },
    { name: "Axis Bank", rate: 13 }
];

// Function to calculate SIP returns
function calculateSIP() {
    let amount = parseFloat(document.getElementById("amount").value);
    let years = parseFloat(document.getElementById("years").value);
    let rate = parseFloat(document.getElementById("rate").value) / 100;

    let n = 12 * years;
    let r = rate / 12;
    
    let finalAmount = amount * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    finalAmount = finalAmount.toFixed(2);

    // Find the closest bank rate
    let bestBank = banks.reduce((prev, curr) => 
        Math.abs(curr.rate - (rate * 100)) < Math.abs(prev.rate - (rate * 100)) ? curr : prev
    );

    document.getElementById("sipResult").innerHTML = 
        `Estimated Returns: ₹${finalAmount} <br> Best Matching Bank: <strong>${bestBank.name}</strong> (Rate: ${bestBank.rate}%)`;
}
