

// APPOINTMENT SECTION --------------------------------------------------------------------------------------------------------------------------------------------------------------

function showAppointments(){
  document.getElementById("dashboardContent").style.display = "none";
  document.getElementById("appointmentsContent").style.display = "block";
  document.getElementById("billingContent").style.display = "none";
  document.getElementById("reportsContent").style.display = "none";
  document.getElementById("usersContent").style.display = "none";
  document.getElementById("doctorsContent").style.display="none";
}

// DASHBOARD SECTION -----------------------------------------------------------------------------------------------------------------------------------------------------------
function showDashboard() {
  document.getElementById("dashboardContent").style.display = "block";
  document.getElementById("appointmentsContent").style.display = "none";
  document.getElementById("billingContent").style.display = "none";
  document.getElementById("reportsContent").style.display = "none";
  document.getElementById("usersContent").style.display = "none";
  document.getElementById("doctorsContent").style.display="none";
}


// BILLING SECTION ==========================================================================================================================================================

function showBilling() {
  document.getElementById("dashboardContent").style.display = "none";
  document.getElementById("appointmentsContent").style.display = "none";
  document.getElementById("billingContent").style.display = "block";
  document.getElementById("reportsContent").style.display = "none";
  document.getElementById("usersContent").style.display = "none";
  document.getElementById("doctorsContent").style.display="none";


}

// REPORTS SECTION =============================================================================================================================================================================  
function showReports() {
  document.getElementById("dashboardContent").style.display = "none";
  document.getElementById("appointmentsContent").style.display = "none";
  document.getElementById("billingContent").style.display = "none";
  document.getElementById("reportsContent").style.display = "block";
  document.getElementById("usersContent").style.display = "none";
  document.getElementById("doctorsContent").style.display="none";


   loadReportsCharts();
}


// function showReports(){
//   dashboardContent.style.display = "none";
//   appointmentsContent.style.display = "none";
//   billingContent.style.display = "none";
//   reportsContent.style.display = "block";

//   loadReportsCharts();
// }

//  LOAD REPORTS =========================================================================
function loadReportsCharts(){

  // Bar Chart – Appointments
  new Chart(document.getElementById("appointmentsChart"), {
    type: "bar",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      datasets: [{
        label: "Appointments",
        data: [20, 35, 30, 40, 25],
        backgroundColor: "#1abc9c"
      }]
    }
  });

  // Pie Chart – Billing
  new Chart(document.getElementById("billingChart"), {
    type: "pie",
    data: {
      labels: ["Paid", "Unpaid"],
      datasets: [{
        data: [75, 25],
        backgroundColor: ["#2ecc71", "#e74c3c"]
      }]
    }
  });
}

// USERS SECTION 
// function showUsers(){
//   dashboardContent.style.display="none";
//   appointmentsContent.style.display="none";
//   billingContent.style.display="none";
//   reportsContent.style.display="none";
//   usersContent.style.display="block";
// }


// USERS ========================================================================================================================== 
function showUsers() { 
  document.getElementById("dashboardContent").style.display = "none";
  document.getElementById("appointmentsContent").style.display = "none";
  document.getElementById("billingContent").style.display = "none";
  document.getElementById("reportsContent").style.display = "none";
  document.getElementById("usersContent").style.display = "block";
  document.getElementById("doctorsContent").style.display="none";

}


function openUserModal(){
  document.getElementById("userModal").style.display="flex";
}

function closeUserModal(){
  document.getElementById("userModal").style.display="none";
}


// DOCTORS SECTION 
// function showDoctors(){
//   dashboardContent.style.display="none";
//   usersContent.style.display="none";
//   appointmentsContent.style.display="none";
//   billingContent.style.display="none";
//   reportsContent.style.display="none";
//   doctorsContent.style.display="block";
// }

// DOCTORS SECTION ============================================================================================================================================================== 
function showDoctors(){
  document.getElementById("dashboardContent").style.display="none";
  document.getElementById("usersContent").style.display="none";
  document.getElementById("appointmentsContent").style.display="none";
  document.getElementById("billingContent").style.display="none";
  document.getElementById("reportsContent").style.display="none";
  document.getElementById("doctorsContent").style.display="block";
}



// SIDEBAR LINKS ============================================================================================================================================

function setActive(clickedLink) {

    // Remove active from all sidebar links
    const links = document.querySelectorAll(".sidebar a");
    links.forEach(link => link.classList.remove("active"));

    // Add active to clicked one
    clickedLink.classList.add("active");
}


document.addEventListener("DOMContentLoaded", function() {
    const firstRole = document.querySelector(".sidebar a");
    if (firstRole) {
        firstRole.classList.add("active");
    }
});
