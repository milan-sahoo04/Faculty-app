// src/utils/helpers.js

// ✅ Email validation
export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// ✅ Phone validation (10 digits)
export function validatePhone(phone) {
  return /^\d{10}$/.test(phone);
}

// ✅ Aadhaar validation (12 digits)
export function validateAadhaar(aadhaar) {
  return /^\d{12}$/.test(aadhaar);
}

// ✅ Format Date (YYYY-MM-DD → DD/MM/YYYY)
export function formatDate(dateStr) {
  const date = new Date(dateStr);
  if (isNaN(date)) return "";
  return date.toLocaleDateString("en-GB"); // DD/MM/YYYY
}

// ✅ Format Time (HH:mm → 12hr with AM/PM)
export function formatTime(timeStr) {
  const date = new Date(`1970-01-01T${timeStr}:00`);
  if (isNaN(date)) return "";
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ✅ Calculate Duration between two times
export function calculateDuration(startTime, endTime) {
  const start = new Date(`1970-01-01T${startTime}:00`);
  const end = new Date(`1970-01-01T${endTime}:00`);
  if (isNaN(start) || isNaN(end)) return "";

  let diff = (end - start) / 60000; // minutes
  if (diff < 0) diff += 24 * 60; // handle overnight sessions

  const hours = Math.floor(diff / 60);
  const minutes = diff % 60;
  return `${hours}h ${minutes}m`;
}
