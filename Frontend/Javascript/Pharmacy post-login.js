
// DASHBOARD SECTION ................................................................................................................................................



function showPharmacyDashboard() {
  document.getElementById("DashboardContent").style.display = "block";
  document.getElementById("PrescriptionContent").style.display = "none";
  document.getElementById("DispensedContent").style.display = "none";
  document.getElementById("inventorySection").style.display = "none";
    document.getElementById("billingPage").style.display = "none";

}




// PRESCRIPTION PAGE SECTION ................................................................................................................................................


function showPrescritions() {
  document.getElementById("DashboardContent").style.display = "none";
  document.getElementById("PrescriptionContent").style.display = "block";
  document.getElementById("DispensedContent").style.display = "none";
  document.getElementById("inventorySection").style.display = "none";
    document.getElementById("billingPage").style.display = "none";

}



// DISPENSE COMPLETED SECTION  ................................................................................................................................................


function showDispensed() {
  document.getElementById("DashboardContent").style.display = "none";
  document.getElementById("PrescriptionContent").style.display = "none";
  document.getElementById("DispensedContent").style.display = "block";
  document.getElementById("inventorySection").style.display = "none";
    document.getElementById("billingPage").style.display = "none";

}

// Inventory section ................................................................................................................................................
function showInventory() {
    document.getElementById("DashboardContent").style.display = "none";
    document.getElementById("PrescriptionContent").style.display = "none";
    document.getElementById("DispensedContent").style.display = "none";
    document.getElementById("inventorySection").style.display = "block";
    document.getElementById("billingPage").style.display = "none";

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
