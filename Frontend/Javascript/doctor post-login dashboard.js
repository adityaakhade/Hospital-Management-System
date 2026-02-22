
// DASHBOARD SECTION ===========================================================================================================================================

function showDoctorDashboard() {
  document.getElementById("doctorDashboardContent").style.display = "block";
  document.getElementById("doctorAppointmentsContent").style.display = "none";
  document.getElementById("patientHistoryContent").style.display = "none";
  document.getElementById("prescriptionContent").style.display = "none";
  document.getElementById("prescriptionListContent").style.display = "none";
  document.getElementById("doctorProfileContent").style.display =" none"


  loadDoctorCharts();
}

window.onload = function() {
  loadDoctorCharts();
};


function loadDoctorCharts() {

  // Bar Chart - Appointments
  const ctx1 = document.getElementById('appointmentsChart').getContext('2d');
  new Chart(ctx1, {
    type: 'bar',
    data: {
      labels: ['Pending', 'Completed', 'Cancelled'],
      datasets: [{
        label: 'Appointments',
        data: [5, 8, 2],
        backgroundColor: [
          '#f39c12',
          '#2ecc71',
          '#e74c3c'
        ]
      }]
    },
    options: {
      responsive: true
    }
  });

  // Pie Chart - Patient Cases
  const ctx2 = document.getElementById('patientsChart').getContext('2d');
  new Chart(ctx2, {
    type: 'pie',
    data: {
      labels: ['Fever', 'Heart', 'Orthopedic', 'General'],
      datasets: [{
        data: [4, 2, 3, 5],
        backgroundColor: [
          '#3498db',
          '#9b59b6',
          '#e67e22',
          '#1abc9c'
        ]
      }]
    },
    options: {
      responsive: true
    }
  });

}




// APPOINTMENTS CONTENT  ==============================================================================================================================================================================

function showAppointments() {
  document.getElementById("doctorDashboardContent").style.display = "none";
  document.getElementById("doctorAppointmentsContent").style.display = "block";
  document.getElementById("prescriptionContent").style.display = "none";
  document.getElementById("prescriptionListContent").style.display = "none";
  document.getElementById("patientHistoryContent").style.display = "none";
  document.getElementById("doctorProfileContent").style.display =" none"




}




// PRESCRIPTION CONTENT ====================================================================================================================================================================================================


function showPrescriptions() {
  document.getElementById("doctorDashboardContent").style.display = "none";
  document.getElementById("doctorAppointmentsContent").style.display = "none";
  document.getElementById("prescriptionContent").style.display = "block";
  document.getElementById("prescriptionListContent").style.display = "none";
  document.getElementById("patientHistoryContent").style.display = "none";
  document.getElementById("doctorProfileContent").style.display =" none"



}


function addMedicineRow() {
  let table = document.querySelector(".medicine-table");

  let row = table.insertRow(-1);

  row.innerHTML = `
    <td><input type="text" placeholder="Medicine Name"></td>
    <td><input type="text" placeholder="1-0-1"></td>
    <td><input type="text" placeholder="5 Days"></td>
    <td><button type="button" onclick="removeRow(this)">❌</button></td>
  `;
}

function removeRow(button) {
  let row = button.parentElement.parentElement;
  row.remove();
}






// PRESCRIPTION LIST CONTENT =============================================================================================================================================================================================================



function showPrescriptionList() {

  document.getElementById("doctorDashboardContent").style.display = "none";
  document.getElementById("doctorAppointmentsContent").style.display = "none";
  document.getElementById("prescriptionContent").style.display = "none";
  document.getElementById("prescriptionListContent").style.display = "block";
  document.getElementById("patientHistoryContent").style.display = "none";
  document.getElementById("doctorProfileContent").style.display =" none"



}




// PATIENT HISTORY CONTENT ========================================================================================================================================================================================================================================================

function showPatientHistory() {

  document.getElementById("doctorDashboardContent").style.display = "none";
  document.getElementById("doctorAppointmentsContent").style.display = "none";
  document.getElementById("prescriptionContent").style.display = "none";
  document.getElementById("prescriptionListContent").style.display = "none";
  document.getElementById("patientHistoryContent").style.display = "block";
  document.getElementById("doctorProfileContent").style.display =" none"


}

// PROFILE CONTENT ======================================================================================================================================================================================================================================================================================
function showProfile() {
  document.getElementById("doctorDashboardContent").style.display = "none";
  document.getElementById("doctorAppointmentsContent").style.display = "none";
  document.getElementById("patientHistoryContent").style.display = "none";
  document.getElementById("prescriptionContent").style.display = "none";
  document.getElementById("prescriptionListContent").style.display = "none";
  document.getElementById("doctorProfileContent").style.display =" block"
}




// SIDEBAR SECTION ============================================================================
function setActive(clickedLink) {

    const sidebar = clickedLink.closest(".sidebar");
    const links = sidebar.querySelectorAll("a");

    links.forEach(link => link.classList.remove("active"));

    clickedLink.classList.add("active");
}

// If Doctor Dashboard should be active by default: 
document.addEventListener("DOMContentLoaded", function() {
    const firstLink = document.querySelector(".sidebar a");
    if (firstLink) {
        firstLink.classList.add("active");
    }
});


