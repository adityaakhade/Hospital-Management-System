
// dashboard content ================================================================================

function showPatientDashboard() {
  document.getElementById("patientDashboardContent").style.display = "block";
  document.getElementById("bookAppointmentContent").style.display = "none";
  document.getElementById("myAppointmentsContent").style.display = "none";
  document.getElementById("myPrescriptionsContent").style.display = "none";
document.getElementById("profileContent").style.display = "none";



  
}





// appointment booking section ==========================================================================

function updateDoctors(){
  let dept = document.getElementById("department").value;
  let doctorSelect = document.getElementById("doctor");

  doctorSelect.innerHTML = "<option>-- Select Doctor --</option>";

  if(dept === "cardiology"){
    doctorSelect.innerHTML += "<option>Dr. Sharma - Cardiologist</option>";
  }
  else if(dept === "neurology"){
    doctorSelect.innerHTML += "<option>Dr. Reddy - Neurologist</option>";
  }
  else if(dept === "orthopedics"){
    doctorSelect.innerHTML += "<option>Dr. Mehta - Orthopedic</option>";
  }
  else if(dept === "general"){
    doctorSelect.innerHTML += "<option>Dr. Patil - General Physician</option>";
  }
  else if(dept === "pediatrics"){
    doctorSelect.innerHTML += "<option>Dr. Khan - Pediatrician</option>";
  }
}

function confirmAppointment(){
  alert("Appointment Booked Successfully ✅");
  showMyAppointments();   // redirect to appointments page
}

let today = new Date().toISOString().split("T")[0];
document.getElementById("appointmentDate").setAttribute("min", today);

// APPOINTMENT BOOKING SECTION =========================================================================
function showBookAppointment() {
  document.getElementById("patientDashboardContent").style.display = "none";
  document.getElementById("bookAppointmentContent").style.display = "block";
  document.getElementById("myAppointmentsContent").style.display = "none";
  document.getElementById("myPrescriptionsContent").style.display = "none";
document.getElementById("profileContent").style.display = "none";  
}




// MY APPOINTMENT SECTION =============================================================================

function showMyAppointments() {
  document.getElementById("patientDashboardContent").style.display = "none";
  document.getElementById("bookAppointmentContent").style.display = "none";
  document.getElementById("myAppointmentsContent").style.display = "block";
  document.getElementById("myPrescriptionsContent").style.display = "none";
document.getElementById("profileContent").style.display = "none";


  
}

// function filterAppointments(status){
//   let rows = document.querySelectorAll("#appointmentsTable tr[data-status]");

//   rows.forEach(row => {
//     if(status === "all"){
//       row.style.display = "";
//     }
//     else if(row.getAttribute("data-status") === status){
//       row.style.display = "";
//     }
//     else{
//       row.style.display = "none";
//     }
//   });
// }


function cancelAppointment(button){

  let row = button.closest("tr");
  let statusCell = row.querySelector(".status");

  let confirmCancel = confirm("Are you sure you want to cancel this appointment?");
  
  if(confirmCancel){

    statusCell.textContent = "Cancelled";
    statusCell.className = "status cancelled";

    button.remove();   // remove cancel button
  }
}



// PRESCRIPION CONTENT====================================================================================================

function showMyPrescriptions(){
    document.getElementById("patientDashboardContent").style.display = "none";
  document.getElementById("bookAppointmentContent").style.display = "none";
  document.getElementById("myAppointmentsContent").style.display = "none";
    document.getElementById("myPrescriptionsContent").style.display = "block";
document.getElementById("profileContent").style.display = "none";


}





// PROFILE CONTENT =======================================================================================

function showPatientProfile(){
    document.getElementById("patientDashboardContent").style.display = "none";
  document.getElementById("bookAppointmentContent").style.display = "none";
  document.getElementById("myAppointmentsContent").style.display = "none";
    document.getElementById("myPrescriptionsContent").style.display = "none";
document.getElementById("profileContent").style.display = "block";
}

function enableEdit(){
  let inputs = document.querySelectorAll("#profileContent input");
  inputs.forEach(input => input.disabled = false);

  document.querySelector(".profile-actions").style.display = "block";
}

function cancelEdit(){
  let inputs = document.querySelectorAll("#profileContent input");
  inputs.forEach(input => input.disabled = true);

  document.querySelector(".profile-actions").style.display = "none";
}



function saveProfile(){

  let loader = document.querySelector(".profile-loader");
  let buttons = document.querySelectorAll(".save-btn, .cancel-btn-profile");
  let inputs = document.querySelectorAll("#profileContent input");

  // Show loader
  loader.style.display = "flex";

  // Disable buttons
  buttons.forEach(btn => btn.disabled = true);

  // Simulate backend delay
  setTimeout(function(){

    loader.style.display = "none";

    alert("Profile Updated Successfully ✅");

    // Disable inputs again
    inputs.forEach(input => input.disabled = true);

    // Hide action buttons
    document.querySelector(".profile-actions").style.display = "none";

    // Enable buttons again
    buttons.forEach(btn => btn.disabled = false);

  }, 2000);
}


function setActive(clickedLink) {

    const links = document.querySelectorAll(".sidebar a");

    links.forEach(link => {
        link.classList.remove("active");
    });

    clickedLink.classList.add("active");
}


// QR CODE section ------------------------------------------------------------------------------------------------ 

document.getElementById("appointmentPaymentSection").style.display = "block";


// Add JS for Appointment QR                 ------------------------------------------------------------------------

function generateAppointmentQR() {

    const amount = document.getElementById("appointmentAmount").innerText;

    const upiID = "7719840410-2@ybl";
    const hospitalName = "AbhayaHospital";

    const upiURL = `upi://pay?pa=${upiID}&pn=${hospitalName}&am=${amount}&cu=INR`;

    const qrDiv = document.getElementById("appointmentQRCode");

    document.getElementById("appointmentQRContainer").style.display = "block";
    qrDiv.innerHTML = "";

    new QRCode(qrDiv, {
        text: upiURL,
        width: 200,
        height: 200
    });
}


// confirm Appointment PaymenT  ----------------------------------------------------------------------------------

function confirmAppointmentPayment() {

    const txn = document.getElementById("appointmentTxnId").value;

    if(txn === ""){
        alert("Enter Transaction ID");
        return;
    }

    document.getElementById("appointmentPaymentStatus").innerText = "Paid";
    document.getElementById("appointmentPaymentStatus").classList.remove("pending");
    document.getElementById("appointmentPaymentStatus").classList.add("paid");

    document.getElementById("appointmentPayBtn").disabled = true;

    alert("Appointment Payment Successful!");
}


document.getElementById("appointmentPaymentSection").style.display = "block";
document.getElementById("appointmentQRContainer").style.display = "block";
