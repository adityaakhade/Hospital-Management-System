// ===================================================
// SECTION MANAGEMENT SYSTEM
// ===================================================

/**
 * Show Create Bill Section
 * Hides all other sections and updates sidebar active state
 */
function showCreateBill() {
    // Hide all sections
    document.getElementById("createBillSection").classList.add("active");
    document.getElementById("billingHistorySection").classList.remove("active");
    document.getElementById("invoiceSection").classList.remove("active");
    
    // Update sidebar active state
    updateSidebarActive('createBill');
}

/**
 * Update sidebar active highlight
 * @param {string} activeSection - The section being viewed (createBill, billingHistory, invoice)
 */
function updateSidebarActive(activeSection) {
    // Remove active class from all sidebar links (except logout)
    const sidebarLinks = document.querySelectorAll('.sidebar a:not([href="logout.jsp"])');
    sidebarLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to the clicked link
    switch(activeSection) {
        case 'createBill':
            sidebarLinks[0].classList.add('active');
            break;
        case 'billingHistory':
            sidebarLinks[1].classList.add('active');
            break;
        case 'invoice':
            sidebarLinks[2].classList.add('active');
            break;
    }
}

function loadCharges() {

    const patient = document.getElementById("patientSelect").value;

    if (!patient) {
        alert("Select patient first");
        return;
    }

    document.getElementById("billTableBody").innerHTML = "";

    const dummyData = [
        { type: "Consultation", name: "General Checkup", price: 500, qty: 1 },
        { type: "Lab", name: "Blood Test", price: 800, qty: 1 }
    ];

    dummyData.forEach(service => {
        addServiceRow(service.type, service.name, service.price, service.qty);
    });

    calculateBill();
}

function addManualRow() {
    addServiceRow("", "", 0, 1);
}

function addServiceRow(type, name, price, qty) {

    const row = document.createElement("tr");

    row.innerHTML = `
        <td><input type="text" value="${type}"></td>
        <td><input type="text" value="${name}"></td>
        <td><input type="number" value="${price}" oninput="calculateBill()"></td>
        <td><input type="number" value="${qty}" oninput="calculateBill()"></td>
        <td class="row-total">0</td>
        <td><button style="background:red;color:white;" onclick="this.closest('tr').remove(); calculateBill()">X</button></td>
    `;

    document.getElementById("billTableBody").appendChild(row);

    calculateBill();
}

function calculateBill() {

    let subtotal = 0;

    const rows = document.querySelectorAll("#billTableBody tr");

    rows.forEach(row => {

        const price = parseFloat(row.children[2].querySelector("input").value) || 0;
        const qty = parseFloat(row.children[3].querySelector("input").value) || 0;

        const total = price * qty;

        row.querySelector(".row-total").innerText = total;

        subtotal += total;
    });

    document.getElementById("billSubtotal").innerText = subtotal;

    const discount = parseFloat(document.getElementById("billDiscount").value) || 0;
    const gst = parseFloat(document.getElementById("billGST").value) || 0;

    const grandTotal = subtotal - discount + (subtotal * gst / 100);

    document.getElementById("billGrandTotal").innerText = grandTotal.toFixed(2);
}

function cancelBill() {

    // Clear table
    document.getElementById("billTableBody").innerHTML = "";

    // Reset summary
    document.getElementById("billSubtotal").innerText = 0;
    document.getElementById("billDiscount").value = 0;
    document.getElementById("billGST").value = 0;
    document.getElementById("billGrandTotal").innerText = 0;

    // Reset patient
    document.getElementById("patientSelect").value = "";

    alert("Bill cancelled successfully.");
}

//  generate bill --------------------------------------------------------------------

function generateBill() {

    const rows = document.querySelectorAll("#billTableBody tr");

    if (rows.length === 0) {
        alert("No services added!");
        return;
    }

    const patient = document.getElementById("patientSelect").value;
    const grandTotal = document.getElementById("billGrandTotal").innerText;

    if (!patient) {
        alert("Select patient!");
        return;
    }

    let bills = JSON.parse(localStorage.getItem("bills")) || [];

    const newBill = {
        id: "BILL-" + Date.now(),
        patient: patient,
        date: new Date().toLocaleDateString(),
        total: "₹" + grandTotal
    };

    bills.push(newBill);

    localStorage.setItem("bills", JSON.stringify(bills));

    alert("Bill Generated & Saved Successfully!");

    cancelBill(); // clear form
}

/**
 * Show Billing History Section
 * Hides all other sections and updates sidebar active state
 */
function showBillingHistory() {
    // Hide all sections
    document.getElementById("createBillSection").classList.remove("active");
    document.getElementById("billingHistorySection").classList.add("active");
    document.getElementById("invoiceSection").classList.remove("active");
    
    // Update sidebar active state
    updateSidebarActive('billingHistory');
    
    // Load billing history data
    loadBillingHistory();
}

function loadBillingHistory() {
    const bills = JSON.parse(localStorage.getItem("bills")) || [];
    const table = document.getElementById("historyTable");
    table.innerHTML = "";

    bills.forEach((bill, index) => {
        table.innerHTML += `
            <tr>
                <td>${bill.id}</td>
                <td>${bill.patient}</td>
                <td>${bill.date}</td>
                <td>${bill.total}</td>
                <td>
                    <button onclick="deleteBill(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function deleteBill(index) {
    let bills = JSON.parse(localStorage.getItem("bills")) || [];
    bills.splice(index, 1);
    localStorage.setItem("bills", JSON.stringify(bills));
    loadBillingHistory();
}





/**
 * Show Invoice Section
 * Hides all other sections and updates sidebar active state
 */
function showInvoice() {
    // Hide all sections
    document.getElementById("createBillSection").classList.remove("active");
    document.getElementById("billingHistorySection").classList.remove("active");
    document.getElementById("invoiceSection").classList.add("active");
    
    // Update sidebar active state
    updateSidebarActive('invoice');
}





// Initial billing data
let billingData = [
    { description: "General Ward Charges", qty: 3, price: 1 },
    { description: "Consultation Fee", qty: 1, price: 1 }
];

// Function to add item manually
function addNewItem() {
    const descInput = document.getElementById('item-desc');
    const qtyInput = document.getElementById('item-qty');
    const priceInput = document.getElementById('item-price');

    // Validation
    if (!descInput.value || !qtyInput.value || !priceInput.value) {
        alert("Please fill in all fields");
        return;
    }

    // Add to data array
    const newItem = {
        description: descInput.value,
        qty: parseInt(qtyInput.value),
        price: parseFloat(priceInput.value)
    };

    billingData.push(newItem);

    // Refresh the table and totals
    renderInvoice();

    // Clear inputs
    descInput.value = '';
    qtyInput.value = '';
    priceInput.value = '';
}

// Function to remove item from invoice
function removeItem(index) {
    if (index >= 0 && index < billingData.length) {
        billingData.splice(index, 1);
        renderInvoice();
    }
}

function renderInvoice() {
    const tableBody = document.getElementById('invoice-items');
    let subtotal = 0;

    tableBody.innerHTML = billingData.map((item, index) => {
        const total = item.qty * item.price;
        subtotal += total;
        return `
            <tr>
                <td>${item.description}</td>
                <td style="text-align: center;">${item.qty}</td>
                <td style="text-align: right;">₹${item.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                <td style="text-align: right;">₹${total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                <td style="text-align: center;">
                    <button class="btn-delete" onclick="removeItem(${index})" title="Delete Item">×</button>
                </td>
            </tr>
        `;
    }).join('');

    const tax = subtotal * 0.05;
    const grandTotal = subtotal + tax;

    document.getElementById('subtotal').innerText = `₹${subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    document.getElementById('tax').innerText = `₹${tax.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    document.getElementById('grand-total').innerText = `₹${grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// Initial Render
renderInvoice();

// ===================================================
// PROFESSIONAL PRINT INVOICE FUNCTION
// ===================================================
function printInvoice() {
    try {
        // Show invoice section
        const invoiceSection = document.getElementById('invoiceSection');
        if (!invoiceSection) {
            alert("Invoice section not found!");
            return;
        }
        
        // Mark for printing
        invoiceSection.classList.add('printing');
        
        // Small delay to ensure CSS is applied
        setTimeout(() => {
            window.print();
            invoiceSection.classList.remove('printing');
        }, 100);
    } catch (error) {
        console.error('Print error:', error);
        alert("Error printing invoice. Please try again.");
    }
}

// ===================================================
// PROFESSIONAL PDF DOWNLOAD FUNCTION
// ===================================================
function downloadPDF(button) {
    try {
        const invoiceElement = document.querySelector('.invoice-container');
        
        if (!invoiceElement) {
            alert("Invoice not found! Please check if invoice is loaded.");
            return;
        }
        
        // Check if html2pdf library is loaded
        if (typeof html2pdf === 'undefined') {
            alert("PDF library is loading. Please wait a moment and try again.");
            return;
        }
        
        // Show temporary message
        const originalText = button.textContent;
        button.textContent = "Generating PDF...";
        button.disabled = true;
        
        // Clone the element to avoid modifying the original
        const elementToPrint = invoiceElement.cloneNode(true);
        
        // Add PDF generation class for better styling
        elementToPrint.classList.add('pdf-generating');
        
        // Remove any action buttons from the cloned element
        const actionButtons = elementToPrint.querySelectorAll('.btn-delete, .invoice-actions');
        actionButtons.forEach(btn => btn.remove());
        
        // PDF Configuration optimized for A4 and stability
        const options = {
            margin:         [15, 15, 15, 15],  // 15mm margins for better PDF layout
            filename:       'Invoice_' + new Date().toISOString().split('T')[0] + '_' + Math.random().toString(36).substr(2, 9) + '.pdf',
            image:          { 
                type:       'jpeg',
                quality:    0.95  // Slightly reduced for better stability
            },
            html2canvas:    {
                scale:      1.5,  // Reduced scale for better stability and less blank pages
                useCORS:    true,
                allowTaint: true,
                backgroundColor: '#ffffff',
                logging:    false,
                removeContainer: true,  // Clean up temporary containers
                foreignObjectRendering: false  // Disable for better compatibility
            },
            jsPDF:          {
                unit:       'mm',
                format:     'a4',
                orientation: 'portrait',
                compress:   true  // Compress PDF for smaller file size
            },
            pagebreak:      { 
                mode:       ['css', 'legacy'],  // Removed 'avoid-all' to allow proper table breaks
                before:     ['.page-break-before'],
                after:      ['.page-break-after'],
                avoid:      ['tr', '.summary-row']  // Avoid breaking table rows and summary
            }
        };
        
        // Generate and save PDF with better error handling
        html2pdf()
            .set(options)
            .from(elementToPrint)
            .save()
            .catch(error => {
                console.error('PDF generation failed:', error);
                alert('Error generating PDF: ' + (error.message || 'Unknown error occurred'));
            })
            .finally(() => {
                // Clean up cloned element
                if (elementToPrint.parentNode) {
                    elementToPrint.parentNode.removeChild(elementToPrint);
                }
                
                // Restore button state
                button.textContent = originalText;
                button.disabled = false;
            });
            
    } catch (error) {
        console.error('PDF function error:', error);
        alert("Unexpected error: " + error.message);
        
        // Restore button state even on error
        if (button) {
            button.textContent = button.getAttribute('data-original-text') || "Download PDF";
            button.disabled = false;
        }
    }
}

// ===================================================
// PAGE INITIALIZATION - ON PAGE LOAD
// ===================================================

/**
 * Initialize dashboard on page load
 * - Set "Create New Bill" section as active
 * - Highlight first sidebar item
 * - Load initial data
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('Dashboard initialized');
    
    // Show Create New Bill section by default
    showCreateBill();
    
    // Calculate initial revenue (if billing history exists)
    calculateRevenue();
    
    // Initialize invoice on page load
    renderInvoice();
    
    // Log initialization complete
    console.log('Dashboard ready - Create New Bill section active');
});


function generateQR() {

    const amount = document.getElementById("totalAmount").innerText;

    const upiID = "7719840410-2@ybl";
    const hospitalName = "AbhayaHospital";

    const upiURL = `upi://pay?pa=${upiID}&pn=${hospitalName}&am=${amount}&cu=INR`;

    document.getElementById("qrContainer").style.display = "block";

    document.getElementById("qrcode").innerHTML = "";

    new QRCode(document.getElementById("qrcode"), {
        text: upiURL,
        width: 200,
        height: 200
    });
}
function markAsPaid() {
    // document.getElementById("paymentStatus").innerText = "Paid";
    // document.getElementById("paymentStatus").classList.remove("pending");
    // document.getElementById("paymentStatus").classList.add("paid");
    // document.querySelector("button").disabled = true;






//     function markAsPaid() {

//     const txn = document.getElementById("txnId").value;

//     if(txn === ""){
//         alert("Please enter transaction ID");
//         return;
//     }

//     document.getElementById("paymentStatus").innerText = "Paid";
//     document.getElementById("paymentStatus").classList.add("paid");

//     alert("Payment Successful\nTransaction ID: " + txn);
// }


function markAsPaid() {
    const txn = document.getElementById("txnId").value;

    if (txn.trim() === "") {
        alert("Please enter UPI Transaction ID");
        return;
    }

    document.getElementById("paymentStatus").innerText = "Paid";
    document.getElementById("paymentStatus").classList.remove("pending");
    document.getElementById("paymentStatus").classList.add("paid");

    alert("Payment marked as successful!");
}
// QR CODE DISAPPEARS WHEN CLICKED I HAVE PAID  

// document.getElementById("qrContainer").style.display = "none";


}


document.getElementById("payBtn").disabled = true;
