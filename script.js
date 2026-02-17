function calculateEMI() {

    let P = document.getElementById("amount").value;
    let annualRate = document.getElementById("rate").value;
    let years = document.getElementById("years").value;

    let R = annualRate / 12 / 100;   // Monthly interest rate
    let N = years * 12;              // Total months

    let EMI = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);

    document.getElementById("result").innerText =
        "Your Monthly EMI is ₹ " + EMI.toFixed(2);
}
