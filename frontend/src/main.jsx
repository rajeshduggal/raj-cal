import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const weekdayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const monthFormatter = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });

function getCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1);
  const gridStart = new Date(year, month, 1 - firstDay.getDay());
  const days = [];

  for (let index = 0; index < 42; index += 1) {
    const date = new Date(gridStart);
    date.setDate(gridStart.getDate() + index);
    days.push(date);
  }

  return days;
}

function Calendar() {
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  const days = getCalendarDays(currentYear, currentMonth);

  return (
    <main className="calendar-shell">
      <header className="calendar-header">
        <div>
          <p className="eyebrow">Raj Cal</p>
          <h1>{monthFormatter.format(today)}</h1>
        </div>
        <div className="today-badge" aria-label="Today">
          <span className="today-dot" />
          Today
        </div>
      </header>

      <section className="calendar-card" aria-label={`${monthFormatter.format(today)} calendar`}>
        <div className="weekday-row" aria-hidden="true">
          {weekdayNames.map((weekday) => <div key={weekday}>{weekday}</div>)}
        </div>
        <div className="calendar-grid">
          {days.map((date) => {
            const isCurrentMonth = date.getMonth() === currentMonth;
            const isToday = date.toDateString() === today.toDateString();

            return (
              <div
                className={`day-cell${isCurrentMonth ? '' : ' outside-month'}${isToday ? ' today' : ''}`}
                key={date.toISOString()}
              >
                <time dateTime={date.toISOString().slice(0, 10)}>{date.getDate()}</time>
                {isToday && <span className="today-label">Today</span>}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Calendar />
  </StrictMode>,
);
