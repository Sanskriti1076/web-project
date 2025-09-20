// Save a new complaint
export function saveComplaint(newComplaint) {
  let existing = JSON.parse(localStorage.getItem("complaints") || "[]");

  // ensure existing is always an array
  if (!Array.isArray(existing)) {
    existing = [];
  }

  existing.push(newComplaint);
  localStorage.setItem("complaints", JSON.stringify(existing));
}

// Get a single complaint by ID
export function getComplaint(id) {
  let complaints = JSON.parse(localStorage.getItem("complaints") || "[]");

  // ensure complaints is always an array
  if (!Array.isArray(complaints)) {
    complaints = [];
  }

  return complaints.find(c => c.id === id) || null;
}

// Get all complaints (history)
export function getAllComplaints() {
  let complaints = JSON.parse(localStorage.getItem("complaints") || "[]");

  // ensure always array
  if (!Array.isArray(complaints)) {
    complaints = [];
  }

  return complaints;
}

