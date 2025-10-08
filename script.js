function goToApp() {
  document.getElementById("welcome-screen").classList.add("hidden");
  document.getElementById("appointment-screen").classList.remove("hidden");
}
function showDetails(type) {
  let doctorName, doctorContact, doctorSpecialty, serviceTitle;

  if (type === 'home') {
    serviceTitle = "🏠 Home Visit";
    doctorName = "Dr. Rajesh Kumar";
    doctorContact = "+91 9876543210";
    doctorSpecialty = "General Physician";
  } else if (type === 'clinic') {
    serviceTitle = "🏥 Clinic Visit";
    doctorName = "Dr. Priya Sharma";
    doctorContact = "+91 9123456780";
    doctorSpecialty = "Dermatologist";
  } else if (type === 'ambulance') {
    serviceTitle = "🚑 Ambulance Service";
    doctorName = "City Health Ambulance";
    doctorContact = "1800-200-300";
    doctorSpecialty = "24/7 Emergency Care";
  }

  document.getElementById("serviceTitle").innerText = serviceTitle;
  document.getElementById("doctorName").innerText = doctorName;
  document.getElementById("doctorContact").innerText = doctorContact;
  document.getElementById("doctorSpecialty").innerText = doctorSpecialty;

  document.getElementById("detailsModal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("detailsModal").classList.add("hidden");
}
// Symptom dataset
const symptomDatabase = {
  fever: {
    tablet: "Paracetamol 500mg",
    cost: "₹20 (strip of 10)",
    store: "Apollo Pharmacy, Main Road"
  },
  cough: {
    tablet: "Cough Syrup (Benadryl)",
    cost: "₹75 (100ml bottle)",
    store: "MedPlus Pharmacy, City Center"
  },
  headache: {
    tablet: "Aspirin 325mg",
    cost: "₹30 (strip of 10)",
    store: "Guardian Pharmacy, Market Area"
  },
  cold: {
    tablet: "Cetirizine 10mg",
    cost: "₹25 (strip of 10)",
    store: "Wellness Forever, Near Bus Stand"
  }
};

// Function to search
function searchSymptom() {
  const query = document.getElementById("symptomSearch").value.toLowerCase();
  const resultsBox = document.getElementById("searchResults");

  if (query && symptomDatabase[query]) {
    const result = symptomDatabase[query];
    resultsBox.innerHTML = `
      <h4>🔍 Result for: ${query.charAt(0).toUpperCase() + query.slice(1)}</h4>
      <p><strong>Tablet:</strong> ${result.tablet}</p>
      <p><strong>Cost:</strong> ${result.cost}</p>
      <p><strong>Available at:</strong> ${result.store}</p>
      <button class="btn-action">📦 Order Online</button>
    `;
    resultsBox.classList.remove("hidden");
  } else if (query) {
    resultsBox.innerHTML = <p>⚠ No result found for "${query}". Please consult a doctor.</p>;
    resultsBox.classList.remove("hidden");
  } else {
    resultsBox.classList.add("hidden");
  }
}