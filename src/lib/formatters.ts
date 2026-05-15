/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Formats a date string from YYYY-MM-DD to DD-MM-YYYY for display.
 */
export const formatDisplayDate = (dateStr: string): string => {
  if (!dateStr || dateStr === 'N/A') return dateStr;
  
  // If already matches DD-MM-YYYY, return as is
  if (/^\d{2}-\d{2}-\d{4}$/.test(dateStr)) return dateStr;
  
  // Try to parse YYYY-MM-DD
  const parts = dateStr.split('-');
  if (parts.length === 3 && parts[0].length === 4) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  
  return dateStr;
};

/**
 * Formats a time string from HH:MM (24-hour) to HH:MM AM/PM (12-hour).
 */
export const formatDisplayTime = (timeStr: string): string => {
  if (!timeStr || timeStr === 'N/A') return timeStr;
  
  // If already matches 12h format (with AM/PM), return as is
  if (/(AM|PM)$/i.test(timeStr)) {
    return timeStr;
  }
  
  // Try to parse HH:MM (24-hour)
  const parts = timeStr.split(':');
  if (parts.length >= 2) {
    let hours = parseInt(parts[0]);
    const minutes = parts[1];
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    const strHours = hours < 10 ? `0${hours}` : hours;
    return `${strHours}:${minutes} ${ampm}`;
  }
  
  return timeStr;
};
