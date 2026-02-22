
// DASHBOARD SECTION ................................................................................................................................................



function showPharmacyDashboard() {
  // Remove active from all pages
  document.getElementById("DashboardContent").classList.add("active");
  document.getElementById("PrescriptionContent").classList.remove("active");
  document.getElementById("DispensedContent").classList.remove("active");
  document.getElementById("inventorySection").classList.remove("active");
  document.getElementById("billingPage").classList.remove("active");
  document.getElementById("reportsPage").classList.remove("active");
}

document.addEventListener("DOMContentLoaded", function () {

  function loadDashboardCharts() {

    const bills = JSON.parse(localStorage.getItem("bills")) || [];
    const prescriptions = JSON.parse(localStorage.getItem("prescriptions")) || [];
    const inventory = JSON.parse(localStorage.getItem("inventory")) || [];

    // ================= SALES OVERVIEW =================

    let todaySales = 0;
    let weekSales = 0;
    let monthSales = 0;

    const now = new Date();

    bills.forEach(bill => {
      const billDate = new Date(bill.date);
      const diffDays = (now - billDate) / (1000 * 60 * 60 * 24);

      if (billDate.toDateString() === now.toDateString()) {
        todaySales += bill.grandTotal;
      }

      if (diffDays <= 7) {
        weekSales += bill.grandTotal;
      }

      if (billDate.getMonth() === now.getMonth() &&
          billDate.getFullYear() === now.getFullYear()) {
        monthSales += bill.grandTotal;
      }
    });

    new Chart(document.getElementById("salesChart"), {
      type: "bar",
      data: {
        labels: ["Today", "This Week", "This Month"],
        datasets: [{
          label: "Sales (₹)",
          data: [todaySales, weekSales, monthSales],
          backgroundColor: ["#ff00cc", "#ff6699", "#ff99cc"]
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } }
      }
    });

    // ================= PRESCRIPTION STATUS =================

    let completed = 0;
    let pending = 0;

    prescriptions.forEach(p => {
      if (p.status === "Completed") completed++;
      else pending++;
    });

    new Chart(document.getElementById("prescriptionChart"), {
      type: "doughnut",
      data: {
        labels: ["Completed", "Pending"],
        datasets: [{
          data: [completed, pending],
          backgroundColor: ["#28a745", "#ffc107"]
        }]
      },
      options: {
        responsive: true
      }
    });

    // ================= STOCK STATUS =================

    let normal = 0;
    let low = 0;
    let critical = 0;

    inventory.forEach(item => {
      if (item.quantity > 20) normal++;
      else if (item.quantity >= 5) low++;
      else critical++;
    });

    new Chart(document.getElementById("stockChart"), {
      type: "bar",
      data: {
        labels: ["Normal Stock", "Low Stock", "Critical Stock"],
        datasets: [{
          label: "Medicines",
          data: [normal, low, critical],
          backgroundColor: ["#28a745", "#ff9800", "#dc3545"]
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } }
      }
    });

  }

  // Load charts when Dashboard is opened
  const dashboardNav = document.getElementById("nav-dashboard");
  if (dashboardNav) {
    dashboardNav.addEventListener("click", loadDashboardCharts);
  }

});





// PRESCRIPTION PAGE SECTION ................................................................................................................................................


function showPrescritions() {
  document.getElementById("DashboardContent").classList.remove("active");
  document.getElementById("PrescriptionContent").classList.add("active");
  document.getElementById("DispensedContent").classList.remove("active");
  document.getElementById("inventorySection").classList.remove("active");
  document.getElementById("billingPage").classList.remove("active");
  document.getElementById("reportsPage").classList.remove("active");
}



// DISPENSE COMPLETED SECTION  ................................................................................................................................................


function showDispensed() {
  document.getElementById("DashboardContent").classList.remove("active");
  document.getElementById("PrescriptionContent").classList.remove("active");
  document.getElementById("DispensedContent").classList.add("active");
  document.getElementById("inventorySection").classList.remove("active");
  document.getElementById("billingPage").classList.remove("active");
  document.getElementById("reportsPage").classList.remove("active");
}

// Inventory section ................................................................................................................................................
function showInventory() {
  document.getElementById("DashboardContent").classList.remove("active");
  document.getElementById("PrescriptionContent").classList.remove("active");
  document.getElementById("DispensedContent").classList.remove("active");
  document.getElementById("inventorySection").classList.add("active");
  document.getElementById("billingPage").classList.remove("active");
  document.getElementById("reportsPage").classList.remove("active");
}


// =====================================
// PAGE INITIALIZATION ON LOAD
// =====================================

document.addEventListener("DOMContentLoaded", function () {
    console.log("Page loaded - Initializing Pharmacy Dashboard");
    
    // Show Dashboard by default on page load
    showPharmacyDashboard();
    
    // =====================================
    // ADD MEDICINE FORM TOGGLE
    // =====================================
    
    let isFormVisible = false;

    const addBtn = document.getElementById("inventoryAddBtn");
    const formWrapper = document.getElementById("addMedicineFormWrapper");
    const cancelBtn = document.getElementById("cancelMedicineBtn");
    const form = document.getElementById("addMedicineForm");

    // Verify elements exist before attaching listeners
    if (!addBtn || !formWrapper) {
        console.warn("Warning: Add button or form wrapper not found in DOM");
        return;
    }

    // Toggle form visibility on Add button click
    addBtn.addEventListener("click", function (e) {
        e.preventDefault();
        isFormVisible = !isFormVisible;
        formWrapper.classList.toggle("active");
    });

    // Close form on Cancel button click
    if (cancelBtn) {
        cancelBtn.addEventListener("click", function (e) {
            e.preventDefault();
            formWrapper.classList.remove("active");
            isFormVisible = false;
        });
    }

    // Handle form submission
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            // Form submission logic here (e.g., API call)
            console.log("Medicine form submitted");
            
            // Reset form and close
            form.reset();
            formWrapper.classList.remove("active");
            isFormVisible = false;
            
            // Optional: Show success message
            alert("Medicine added successfully!");
        });
    }

});





// BILLING SECTION ..........................................................................................................................

function showBilling() {
    document.getElementById("DashboardContent").style.display = "none";
    document.getElementById("PrescriptionContent").style.display = "none";
    document.getElementById("DispensedContent").style.display = "none";
    document.getElementById("inventorySection").style.display = "none";
    document.getElementById("billingPage").style.display = "block";
    document.getElementById("reportsPage").style.display = "none";

}


document.addEventListener("DOMContentLoaded", function() {

  // ----- VARIABLES -----
  let billCounter = 1;
  const billNumberInput = document.getElementById("billNumber");
  const billDateInput = document.getElementById("billDate");
  const medicineTableBody = document.querySelector("#medicineTable tbody");
  const addMedicineBtn = document.getElementById("addMedicineRow");

  const subtotalInput = document.getElementById("subtotal");
  const discountInput = document.getElementById("discount");
  const gstInput = document.getElementById("gst");
  const grandTotalInput = document.getElementById("grandTotal");
  const amountPaidInput = document.getElementById("amountPaid");
  const balanceInput = document.getElementById("balance");

  const generateBillBtn = document.getElementById("generateBill");
  const cancelBillBtn = document.getElementById("cancelBill");

  // Sample Inventory
  const inventory = [
    { name: "Paracetamol 500mg", price: 25 },
    { name: "Amoxicillin 250mg", price: 45 },
    { name: "Cough Syrup", price: 75 }
  ];

  // ----- INITIAL BILL SETUP -----
  function initBill() {
    billNumberInput.value = "BILL-" + String(billCounter).padStart(4, "0");
    const now = new Date();
    billDateInput.value = now.toLocaleString();
    medicineTableBody.innerHTML = "";
    updateSummary();
  }
  initBill();

  // ----- ADD MEDICINE ROW -----
  function addMedicineRow() {
    const tr = document.createElement("tr");

    // Medicine select
    const medicineTd = document.createElement("td");
    const select = document.createElement("select");
    select.innerHTML = `<option value="">Select Medicine</option>` + inventory.map(m => `<option value="${m.name}" data-price="${m.price}">${m.name}</option>`).join('');
    medicineTd.appendChild(select);
    tr.appendChild(medicineTd);

    // Quantity
    const qtyTd = document.createElement("td");
    const qtyInput = document.createElement("input");
    qtyInput.type = "number";
    qtyInput.min = 1;
    qtyInput.value = 1;
    qtyTd.appendChild(qtyInput);
    tr.appendChild(qtyTd);

    // Price
    const priceTd = document.createElement("td");
    const priceInput = document.createElement("input");
    priceInput.type = "number";
    priceInput.value = 0;
    priceInput.readOnly = true;
    priceTd.appendChild(priceInput);
    tr.appendChild(priceTd);

    // Total
    const totalTd = document.createElement("td");
    const totalInput = document.createElement("input");
    totalInput.type = "number";
    totalInput.value = 0;
    totalInput.readOnly = true;
    totalTd.appendChild(totalInput);
    tr.appendChild(totalTd);

    // Remove button
    const removeTd = document.createElement("td");
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.style.background = "#dc3545";
    removeBtn.style.color = "#fff";
    removeBtn.style.border = "none";
    removeBtn.style.padding = "4px 8px";
    removeBtn.style.borderRadius = "6px";
    removeBtn.style.cursor = "pointer";
    removeTd.appendChild(removeBtn);
    tr.appendChild(removeTd);

    medicineTableBody.appendChild(tr);

    // ----- EVENT LISTENERS -----
    select.addEventListener("change", () => {
      const selected = select.selectedOptions[0];
      priceInput.value = selected.dataset.price || 0;
      totalInput.value = priceInput.value * qtyInput.value;
      updateSummary();
    });

    qtyInput.addEventListener("input", () => {
      totalInput.value = priceInput.value * qtyInput.value;
      updateSummary();
    });

    removeBtn.addEventListener("click", () => {
      tr.remove();
      updateSummary();
    });
  }

  addMedicineBtn.addEventListener("click", addMedicineRow);

  // ----- UPDATE BILL SUMMARY -----
  function updateSummary() {
    let subtotal = 0;
    medicineTableBody.querySelectorAll("tr").forEach(tr => {
      const total = parseFloat(tr.querySelector("td:nth-child(4) input").value) || 0;
      subtotal += total;
    });
    subtotalInput.value = subtotal;

    const discount = parseFloat(discountInput.value) || 0;
    const gst = parseFloat(gstInput.value) || 0;

    const grandTotal = subtotal - discount + gst;
    grandTotalInput.value = grandTotal;

    const amountPaid = parseFloat(amountPaidInput.value) || 0;
    balanceInput.value = grandTotal - amountPaid;
  }

  [discountInput, gstInput, amountPaidInput].forEach(input => {
    input.addEventListener("input", updateSummary);
  });

  // ----- GENERATE BILL -----
  generateBillBtn.addEventListener("click", () => {
    alert("Bill Generated Successfully! 🎉");
    billCounter++;
    initBill();
  });

  // ----- CANCEL BILL -----
  cancelBillBtn.addEventListener("click", initBill);

});


// REPORTS SECTION ....................................................................................................................................................


function showreports() {
    document.getElementById("DashboardContent").style.display = "none";
    document.getElementById("PrescriptionContent").style.display = "none";
    document.getElementById("DispensedContent").style.display = "none";
    document.getElementById("inventorySection").style.display = "none";
    document.getElementById("billingPage").style.display = "none";
    document.getElementById("reportsPage").style.display = "block";

}

document.addEventListener("DOMContentLoaded", function () {

  function loadReports() {
    const bills = JSON.parse(localStorage.getItem("bills")) || [];
    const inventory = JSON.parse(localStorage.getItem("inventory")) || [];

    const salesTableBody = document.querySelector("#salesTable tbody");
    const inventoryTableBody = document.querySelector("#inventoryStatusTable tbody");

    salesTableBody.innerHTML = "";
    inventoryTableBody.innerHTML = "";

    let totalSales = 0;
    let todaySales = 0;
    const todayDate = new Date().toLocaleDateString();

    // ----- SALES HISTORY -----
    bills.forEach(bill => {

      totalSales += bill.grandTotal;

      const billDate = new Date(bill.date).toLocaleDateString();
      if (billDate === todayDate) {
        todaySales += bill.grandTotal;
      }

      const row = `
        <tr>
          <td>${bill.billNumber}</td>
          <td>${bill.patientName}</td>
          <td>${bill.date}</td>
          <td>${bill.paymentMethod}</td>
          <td>₹${bill.grandTotal}</td>
        </tr>
      `;
      salesTableBody.innerHTML += row;
    });

    // ----- INVENTORY STATUS -----
    let lowStockCount = 0;

    inventory.forEach(item => {

      let status = "";
      let badgeClass = "";

      if (item.quantity > 20) {
        status = "Normal";
        badgeClass = "normal";
      } else if (item.quantity >= 5) {
        status = "Low";
        badgeClass = "low";
        lowStockCount++;
      } else {
        status = "Critical";
        badgeClass = "critical";
        lowStockCount++;
      }

      const row = `
        <tr>
          <td>${item.name}</td>
          <td>${item.quantity}</td>
          <td><span class="badge ${badgeClass}">${status}</span></td>
        </tr>
      `;

      inventoryTableBody.innerHTML += row;
    });

    // ----- UPDATE SUMMARY CARDS -----
    document.getElementById("totalSales").textContent = "₹" + totalSales;
    document.getElementById("totalBills").textContent = bills.length;
    document.getElementById("todaySales").textContent = "₹" + todaySales;
    document.getElementById("lowStockCount").textContent = lowStockCount;
  }

  // Load reports when Reports page is opened
  const reportsNav = document.getElementById("nav-reports");
  if (reportsNav) {
    reportsNav.addEventListener("click", loadReports);
  }

  // ----- SEARCH BILL -----
  document.getElementById("searchBill").addEventListener("input", function () {
    const filter = this.value.toLowerCase();
    const rows = document.querySelectorAll("#salesTable tbody tr");

    rows.forEach(row => {
      const billId = row.cells[0].textContent.toLowerCase();
      row.style.display = billId.includes(filter) ? "" : "none";
    });
  });

});





const billData = {
  billNumber: "BILL-0001",
  patientName: "Rahul Sharma",
  date: new Date().toLocaleString(),
  paymentMethod: "Cash",
  grandTotal: 250
};

let bills = JSON.parse(localStorage.getItem("bills")) || [];
bills.push(billData);
localStorage.setItem("bills", JSON.stringify(bills));



function setActive(clickedLink) {

    const links = document.querySelectorAll(".sidebar a");

    links.forEach(link => {
        link.classList.remove("active");
    });

    clickedLink.classList.add("active");
}


// QR CODE SECTION  -----------------------------------------------------------------------------------------------------------------------------

// SHOW  QR ONLY WHEN UPI OPTION SELECTED -------

function handlePaymentMethod() {

    const method = document.getElementById("paymentMethod").value;

    if(method === "UPI") {
        generatePharmacyQR();
        document.getElementById("pharmacyQRSection").style.display = "block";
    } else {
        document.getElementById("pharmacyQRSection").style.display = "none";
    }
}


// GENERATE UPI CODE 

function generatePharmacyQR() {

    const amountField = document.getElementById("grandTotal");

    if(!amountField){
        alert("Grand Total ID not found");
        return;
    }

    const amount = amountField.value;


    if(!amount || amount == 0){
        alert("Grand Total is empty or zero");
        return;
    }

    const upiID = "7719840410-2@ybl";
    const hospitalName = "AbhayaHospital";

    const upiURL = `upi://pay?pa=${upiID}&pn=${hospitalName}&am=${amount}&cu=INR`;

    const qrDiv = document.getElementById("pharmacyQRCode");

    if(!qrDiv){
        alert("QR Div not found");
        return;
    }

    qrDiv.innerHTML = "";

    new QRCode(qrDiv, {
        text: upiURL,
        width: 200,
        height: 200
    });

    alert("QR Generated Successfully");
}



// CONFIRM PAYMENT -------------------------------------------------------

function confirmPharmacyPayment() {

    const txn = document.getElementById("pharmacyTxnId").value;

    if(txn === "") {
        alert("Enter Transaction ID");
        return;
    }

    alert("Payment Successful!");

    document.getElementById("paymentMethod").disabled = true;

    // Optional: disable Generate Invoice until paid
}


// CONDITION FOR MAKING PAYMENT---------------------------------------------------- 

function handlePaymentMethod() {

    const method = document.getElementById("paymentMethod").value;
    const amount = document.getElementById("grandTotal").value;

    if(amount == 0){
        alert("Please generate bill first");
        document.getElementById("paymentMethod").value = "Cash";
        return;
    }

    if(method === "UPI") {
        document.getElementById("pharmacyQRSection").style.display = "block";
        generatePharmacyQR();
    } else {
        document.getElementById("pharmacyQRSection").style.display = "none";
    }
}
