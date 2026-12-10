const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const monthYear = document.querySelector(".month-year");
// console.log(prev, next, monthYear);
const now = new Date();
// console.dir(now);
let currentMonth = now.getMonth();
let currentYear = now.getFullYear();
// console.log(currentMonth, currentYear);
// monthYear.textContent = `${currentMonth + 1} - ${currentYear}`;

const monthIndexToName = {
  0: "Jan",
  1: "Feb",
  2: "Mar",
  3: "Apr",
  4: "May",
  5: "Jun",
  6: "Jul",
  7: "Aug",
  8: "Sep",
  9: "Oct",
  10: "Nov",
  11: "Dec",
};

prev.addEventListener("click", () => {
  if (currentMonth !== 0) {
    currentMonth--;
  } else {
    currentMonth = 11;
    currentYear--;
  }

  // monthYear.textContent = `${currentMonth} - ${currentYear}`
  renderMonth(currentMonth, currentYear);
});
next.addEventListener("click", () => {
  if (currentMonth !== 11) {
    currentMonth++;
  } else {
    currentMonth = 0;
    currentYear++;
  }

  // monthYear.textContent = `${currentMonth} - ${currentYear}`
  renderMonth(currentMonth, currentYear);
});

const dateNumberElements = document.querySelectorAll(".date-number");
// console.log(dateNumberElements);

function renderMonth(monthIndex, yearNumber) {
  // monthYear.textContent = `${monthIndex +1} - ${yearNumber}`;
  monthYear.textContent = `${monthIndexToName[monthIndex]} - ${yearNumber}`;

  const firstDate = new Date(yearNumber, monthIndex, 1);
  console.log(firstDate);
  const firstDay = firstDate.getDay();
  console.log(firstDay);
  const numDaysInMonth = new Date(yearNumber, monthIndex + 1, 0).getDate();
  console.log(numDaysInMonth);

  dateNumberElements.forEach((cell, index) => {
    // console.log(cell);
    const dateNumber = index + 1 - firstDay;
    dateNumber > 0 && dateNumber <= numDaysInMonth
      ? (cell.textContent = dateNumber)
      : (cell.textContent = "-");
    // if ((dateNumber > 0) &&(dateNumber<=numDaysInMonth)) {
    //   cell.textContent = dateNumber
    // } else {
    //   cell.textContent = '-'
    // }
    const today = new Date()
    if (today.getFullYear()===yearNumber && today.getMonth()===monthIndex && today.getDate()===dateNumber) {
     cell.classList.add('today')
    } else {
        cell.classList.remove('today')
    }
  });
}
renderMonth(currentMonth, currentYear);

// // тернарний оператор для діапазона місяця
// // підсвічувати поточну дату на календарі (домашка додати свою дату народження з підсвіткою)
// // дизайн всього календаря
// const x = 5
// const y = 10
// // const result =(умова)?(якщо умова true):(якщо умова false)
// const result =(x<y)?('y більше'):('x більше')
