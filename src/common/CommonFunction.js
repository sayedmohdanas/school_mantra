import moment from "moment/moment";
import Toast from "react-native-toast-message";

export function calc_age(inputDate) {
  let formatted_date = moment(new Date(inputDate));
  let today_date = moment(new Date());

  let years = today_date.diff(formatted_date, "years");
  let months = today_date.diff(formatted_date, "months");

  let diff_years = years;
  let diff_months = months - years * 12;

  return diff_years + " Years " + diff_months + " months ";
}

export function is_date_expired(inputDate) {
  if (inputDate === null || inputDate === "") return false;
  let formatted_date = moment(new Date(inputDate));
  let today_date = moment(new Date());
  return today_date.isAfter(formatted_date);
}
export function convertDate(inputFormat) {
  function pad(s) {
    return s < 10 ? "0" + s : s;
  }
  var d = new Date(inputFormat);
  return [pad(d.getDate()), pad(d.getMonth() + 1), d.getFullYear()].join("/");
}
export function timeSince(date) {
  var seconds = Math.floor((new Date() - date) / 1000);
  var interval = seconds / 31536000;

  if (interval > 1) {
    return Math.floor(interval) + " yr";
  }
  interval = seconds / 2592000;
  if (interval > 1) {
    return Math.floor(interval) + " mos";
  }
  interval = seconds / 86400;
  if (interval > 1) {
    return Math.floor(interval) + " day";
  }
  interval = seconds / 3600;
  if (interval > 1) {
    return Math.floor(interval) + " hr";
  }
  interval = seconds / 60;
  if (interval > 1) {
    return Math.floor(interval) + " min";
  }
  return Math.floor(seconds) + " sec";
}
export function romanToNumber(roman) {
  const romanNumerals = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };

  let result = 0;
  let prevValue = 0;

  for (let i = roman.length - 1; i >= 0; i--) {
    const currentChar = roman[i];
    const currentValue = romanNumerals[currentChar];

    if (currentValue < prevValue) {
      result -= currentValue; // Subtract if the current value is less than the previous
    } else {
      result += currentValue; // Add if the current value is greater or equal
    }

    prevValue = currentValue;
  }

  return result;
}

export function formatDateToDDMMYYYY(date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}
export function sanitizeDescription(description) {
  // Remove HTML tags using a regular expression
  const sanitizedDescription = description.replace(/<\/?[^>]+(>|$)/g, "");

  // Optionally, you can further sanitize the text by escaping special characters
  const safeSanitizedDescription = escapeHtml(sanitizedDescription);

  return safeSanitizedDescription;
}
export function filterActivitiesByMonth(activities, month) {
  return activities.filter((activity) => {
    const activityMonth = new Date(activity.start_date).getMonth() + 1; // Get month from start_date (0-based index, so +1)
    return activityMonth === month; // Compare with passed month
  });
}

function escapeHtml(text) {
  const htmlEscapes = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#x27;",
    "/": "&#x2F;",
  };
  return text.replace(/[&<>"'/]/g, (char) => htmlEscapes[char]);
}
export function formatDate(date) {
  const options = { year: "numeric", month: "short", day: "numeric" };
  let formattedDate = date.toLocaleDateString("en-US", options);

  // Replace "th" in day with "st" or "nd" or "rd"
  formattedDate = formattedDate.replace(/(\d+)(th)/, (match, day) => {
    if (day >= 11 && day <= 13) {
      return day + "th"; // Use "th" for 11th, 12th, and 13th
    }
    const lastDigit = day % 10;
    switch (lastDigit) {
      case 1:
        return day + "st";
      case 2:
        return day + "nd";
      case 3:
        return day + "rd";
      default:
        return day + "th";
    }
  });

  return formattedDate;
}
// export function format_Date(date) {
//   const options = { weekday: "long", month: "short", day: "numeric" };
//   const dateParts = new Intl.DateTimeFormat("en-US", options).formatToParts(
//     date
//   );

//   const day = date.getDate();
//   const month = dateParts.find((part) => part.type === "month").value;
//   const weekday = dateParts.find((part) => part.type === "weekday").value;

//   // Add the ordinal suffix to the day
//   let dayWithSuffix;
//   if (day % 10 === 1 && day !== 11) {
//     dayWithSuffix = `${day}st`;
//   } else if (day % 10 === 2 && day !== 12) {
//     dayWithSuffix = `${day}nd`;
//   } else if (day % 10 === 3 && day !== 13) {
//     dayWithSuffix = `${day}rd`;
//   } else {
//     dayWithSuffix = `${day}th`;
//   }

//   return `${dayWithSuffix} ${month}, ${weekday}`;
// }
export function format_Date(date) {
  if (!date || !(date instanceof Date)) {
    throw new TypeError("Invalid date argument. Please provide a valid Date object.");
  }

  // Ensure we are working in UTC to avoid timezone issues
  const day = date.getUTCDate();
  const monthIndex = date.getUTCMonth();
  const weekdayIndex = date.getUTCDay();

  // Options for formatting
  const options = { weekday: "long", month: "short", day: "numeric" };

  // Create an Intl.DateTimeFormat object with UTC options
  const dateParts = new Intl.DateTimeFormat("en-US", {
    ...options,
    timeZone: "UTC"
  }).formatToParts(date);

  // Extract month and weekday using the formatToParts method
  const month = dateParts.find((part) => part.type === "month").value;
  const weekday = dateParts.find((part) => part.type === "weekday").value;

  // Add the ordinal suffix to the day
  let dayWithSuffix;
  if (day % 10 === 1 && day !== 11) {
    dayWithSuffix = `${day}st`;
  } else if (day % 10 === 2 && day !== 12) {
    dayWithSuffix = `${day}nd`;
  } else if (day % 10 === 3 && day !== 13) {
    dayWithSuffix = `${day}rd`;
  } else {
    dayWithSuffix = `${day}th`;
  }

  // Return the formatted date string
  return `${dayWithSuffix} ${month}, ${weekday}`;
}

export function convert_date(date) {
  // Input date string
  // Convert the input date to a JavaScript Date object
  var dateObj = new Date(date);
  // Create an array of month names
  var monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  // Extract day, month, and year from the date object
  var day = dateObj.getDate();
  var month = monthNames[dateObj.getMonth()];
  var year = dateObj.getFullYear().toString().slice(-2); // Extract the last two digits of the year
  // Create the formatted date string
  var formattedDate = day + "-" + month + "-" + year;
  return formattedDate;
}
export function convert_date_reciept(date) {
  var dateObj = new Date(date);

  var monthNames = [
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec"
  ];

  // Date part
  var day = dateObj.getDate().toString().padStart(2, "0");
  var month = monthNames[dateObj.getMonth()];
  var year = dateObj.getFullYear().toString().slice(-2);

  // Time part
  let hours = dateObj.getHours();
  const minutes = dateObj.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  // ✅ Combine date + time
  var formattedDateTime = `${day}-${month}-${year} ${hours
    .toString()
    .padStart(2, "0")}:${minutes} ${ampm}`;

  return formattedDateTime;
}

// export function calculateDateDifference(date1, date2) {
//   // Calculate the time difference in milliseconds
//   const timeDifference = date1 - date2;

//   // Convert the time difference to different time units
//   const milliseconds = timeDifference;
//   const seconds = Math.floor(milliseconds / 1000);
//   const minutes = Math.floor(seconds / 60);
//   const hours = Math.floor(minutes / 60);
//   const days = Math.floor(hours / 24);

//   // Create an object to store the difference in different time units
//   const difference = {
//     milliseconds,
//     seconds,
//     minutes,
//     hours,
//     days,
//   };

//   return difference;
// }
export function calculateDateDifference(fromDate, toDate) {
  // Ensure both are at midnight (removing time component)
  const start = new Date(fromDate);
  const end = new Date(toDate);
  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);

  // Calculate the difference in milliseconds and convert to days
  const msInDay = 1000 * 60 * 60 * 24;
  const diffMs = end - start;

  // Add 1 to include both start and end dates
  const days = Math.floor(diffMs / msInDay) + 1;

  return {
    days: days > 0 ? days : 1, // avoid 0 or negative day count
  };
}

export function formatIndianTimePeriod(timeStart, timeEnd) {
  // Split the input times into hours and minutes
  const [startHour, startMinute] = timeStart.split(':').map(Number);
  const [endHour, endMinute] = timeEnd.split(':').map(Number);

  // Determine if "AM" or "PM" should be used
  const startPeriod = startHour >= 12 ? 'pm' : 'am';
  const endPeriod = endHour >= 12 ? 'pm' : 'am';

  // Convert to 12-hour format
  const formattedStartHour = startHour % 12 || 12;
  const formattedEndHour = endHour % 12 || 12;

  // Create formatted time strings
  const formattedStartTime = `${formattedStartHour}:${String(startMinute).padStart(2, '0')} ${startPeriod}`;
  const formattedEndTime = `${formattedEndHour}:${String(endMinute).padStart(2, '0')} ${endPeriod}`;

  return `${formattedStartTime} - ${formattedEndTime}`;
}
// Example usage of the function
export const UpperCase = e => {
  if (e != null) {
    return e.toLocaleUpperCase();
  }
  return e;
};

export function sortDataByNearestDate(data) {
  // Function to parse date strings into Date objects
  function parseDate(dateString) {
      const [month, day, year] = dateString.split('/');
      return new Date(`${year}-${month}-${day}`);
  }

  // Get the current date
  const currentDate = new Date();

  // Sort the data based on the nearest exam date to the current date
  data.sort((a, b) => {
      const examDateA = parseDate(a.exam_data[0].date);
      const examDateB = parseDate(b.exam_data[0].date);

      const daysDiffA = Math.abs(examDateA - currentDate);
      const daysDiffB = Math.abs(examDateB - currentDate);

      return daysDiffA - daysDiffB;
  });

  return data;
}

export const successToast = (text1, text2 = '', visibilityTime = 4000) => {
  Toast.show({
    type: 'success',
    text1: text1,
    text2: text2,
    position: 'top',
    autoHide: true,
    visibilityTime: visibilityTime,
    text1Style: {fontSize: 16},
    text2Style: {fontSize: 13},
  });
};
export const errorToast = (text1, text2 = '') => {
  Toast.show({
    type: 'error',
    text1: text1,
    text2: text2,
    position: 'top',
    autoHide: true,
    visibilityTime: 4000,
    text1Style: {fontSize: 16},
    text2Style: {fontSize: 16},
  });
};
export const infoToast = (text1, text2 = '') => {
  Toast.show({
    type: 'info',
    text1: text1,
    text2: text2,
    position: 'top',
    autoHide: true,
    visibilityTime: 4000,
    text1Style: {fontSize: responsiveFontSize(16)},
    text2Style: {fontSize: responsiveFontSize(13)},
  });
};
export const customToast = (text1, text2 = '', config = {}) => {
  Toast.show({
    type: 'custom',
    text1: text1,
    text2: text2,
    position: 'top',
    autoHide: true,
    visibilityTime: 4000,
    text1Style: {fontSize: responsiveFontSize(16)},
    text2Style: {fontSize: responsiveFontSize(13)},
    ...config, // Any custom configurations can be passed here
  });
};


export const getInitials = (name) => {
    if (!name) return '';
    const words = name.trim().split(' ');
    
    return words.map(word => word[0]?.toUpperCase()).slice(0, 2).join(' ');
  };