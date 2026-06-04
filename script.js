const startDate = new Date();
const targetDate = new Date('2026-06-28T00:00:00');
const studyHoursPerDay = 6;

const daysLeftEl = document.getElementById('days-left');
const hoursLeftEl = document.getElementById('hours-left');
const minutesLeftEl = document.getElementById('minutes-left');
const studyHoursLeftEl = document.getElementById('study-hours-left');
const calendarGrid = document.getElementById('calendar-grid');
const canvas = document.getElementById('clock');
const ctx = canvas.getContext('2d');

function updateCountdown() {
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();
  const totalMinutes = Math.max(0, Math.floor(diff / 60000));
  const totalHours = Math.max(0, Math.floor(diff / 3600000));
  const totalDays = Math.max(0, Math.floor(diff / 86400000));

  daysLeftEl.textContent = totalDays;
  hoursLeftEl.textContent = totalHours;
  minutesLeftEl.textContent = totalMinutes;

  const remainingDays = totalDays;
  studyHoursLeftEl.textContent = remainingDays * studyHoursPerDay;
}

function drawClock() {
  const now = new Date();
  const radius = canvas.width / 2;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(radius, radius);

  // face
  ctx.beginPath();
  ctx.arc(0, 0, radius - 8, 0, Math.PI * 2);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 4;
  ctx.stroke();

  // ticks
  ctx.lineWidth = 2;
  for (let i = 0; i < 12; i++) {
    const ang = (i * Math.PI) / 6;
    ctx.beginPath();
    ctx.moveTo(Math.cos(ang) * (radius - 14), Math.sin(ang) * (radius - 14));
    ctx.lineTo(Math.cos(ang) * (radius - 24), Math.sin(ang) * (radius - 24));
    ctx.stroke();
  }

  const hour = now.getHours() % 12;
  const minute = now.getMinutes();
  const second = now.getSeconds();

  drawNumbers(radius - 30);
  drawHand(((hour + minute / 60) * Math.PI) / 6, radius * 0.5, 6);
  drawHand(((minute + second / 60) * Math.PI) / 30, radius * 0.75, 4);
  drawHand((second * Math.PI) / 30, radius * 0.85, 2);

  ctx.beginPath();
  ctx.arc(0, 0, 6, 0, Math.PI * 2);
  ctx.fillStyle = '#000';
  ctx.fill();

  ctx.restore();
}

function drawHand(angle, length, width) {
  ctx.beginPath();
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(angle - Math.PI / 2) * length, Math.sin(angle - Math.PI / 2) * length);
  ctx.strokeStyle = '#000';
  ctx.stroke();
}

function buildCalendar() {
  const year = 2026;
  const month = 5; // June is month 5 in zero-indexed Date
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date(startDate);
  today.setHours(0, 0, 0, 0);

  calendarGrid.innerHTML = '';

  for (let i = 0; i < firstDay; i++) {
    const cell = document.createElement('div');
    cell.className = 'calendar-cell';
    calendarGrid.appendChild(cell);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const cell = document.createElement('div');
    cell.className = 'calendar-cell';
    const cellDate = new Date(year, month, day);
    cellDate.setHours(0, 0, 0, 0);
    const text = document.createElement('span');
    text.textContent = day;
    cell.appendChild(text);

    if (cellDate < today) {
      cell.classList.add('completed');
    }
    if (day === 28) {
      cell.classList.add('nqt-day');
    }
    calendarGrid.appendChild(cell);
  }

  const totalCells = firstDay + daysInMonth;
  const remainder = totalCells % 7;
  if (remainder !== 0) {
    for (let i = 0; i < 7 - remainder; i++) {
      const emptyCell = document.createElement('div');
      emptyCell.className = 'calendar-cell';
      calendarGrid.appendChild(emptyCell);
    }
  }
}

function drawNumbers(radius) {
  ctx.fillStyle = '#000';
  ctx.font = 'bold 14px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let num = 1; num <= 12; num++) {
    const ang = ((num % 12) * Math.PI) / 6;
    const x = Math.cos(ang - Math.PI / 2) * radius;
    const y = Math.sin(ang - Math.PI / 2) * radius;
    ctx.fillText(String(num), x, y);
  }
}

function tick() {
  updateCountdown();
  drawClock();
}

buildCalendar();
tick();
setInterval(tick, 1000);
