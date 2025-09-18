// // src/utils/complaintsStorage.js

// export const saveComplaint = (complaint) => {
//   let complaints = JSON.parse(localStorage.getItem('complaints')) || {};
//   complaints[complaint.id] = complaint;
//   localStorage.setItem('complaints', JSON.stringify(complaints));
// };

// export const getComplaint = (complaintId) => {
//   let complaints = JSON.parse(localStorage.getItem('complaints')) || {};
//   return complaints[complaintId] || null;
// };
// utils/complaintsStorage.js
export function saveComplaint(newComplaint) {
  const existing = JSON.parse(localStorage.getItem("complaints") || "[]");
  existing.push(newComplaint);
  localStorage.setItem("complaints", JSON.stringify(existing));
}

export function getComplaint(id) {
  const complaints = JSON.parse(localStorage.getItem("complaints") || "[]");
  return complaints.find(c => c.id === id);
}
export function getAllComplaints() {
  return JSON.parse(localStorage.getItem("complaints") || "[]");
}
