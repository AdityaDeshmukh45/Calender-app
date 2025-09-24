// 🔹 Closure for unique auto-increment IDs
const getId = (function () {
  let id = 0;
  return function () {
    return ++id;
  };
})();

let events = [];

// 🔹 Add Event
function addEvent() {
  const title = document.getElementById("title").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  if (!title || !date || !time) {
    alert("⚠️ Please fill all fields!");
    return;
  }

  const eventDate = new Date(date + " " + time);
  const event = {
    id: getId(),
    title,
    date: eventDate.toLocaleDateString(),
    time: eventDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };

  events.push(event);
  displayEvents(events);

  // 🔔 Reminder (max 10s wait for demo)
  const now = new Date();
  const diff = eventDate.getTime() - now.getTime();
  if (diff > 0) {
    setTimeout(() => {
      alert(`🔔 Reminder: ${event.title} at ${event.time}`);
    }, Math.min(diff, 10000));
  }

  // Reset inputs
  document.getElementById("title").value = "";
  document.getElementById("date").value = "";
  document.getElementById("time").value = "";
}

// 🔹 Display Events
function displayEvents(eventList) {
  const eventsDiv = document.getElementById("events");
  eventsDiv.innerHTML = "";
  if (eventList.length === 0) {
    eventsDiv.innerHTML = "<p>No events found.</p>";
    return;
  }

  const todayStr = new Date().toLocaleDateString();

  eventList.forEach((ev) => {
    const div = document.createElement("div");
    div.className = "event";
    if (ev.date === todayStr) div.classList.add("today");

    div.innerHTML = `
      <strong>${ev.title}</strong><br>
      📅 ${ev.date} ⏰ ${ev.time} (ID: ${ev.id})
      <div class="actions">
        <button onclick="editEvent(${ev.id})">✏️ Edit</button>
        <button onclick="deleteEvent(${ev.id})">🗑️ Delete</button>
      </div>
    `;
    eventsDiv.appendChild(div);
  });
}

// 🔹 Filter by date
function filterEvents() {
  const filterDate = document.getElementById("filterDate").value;
  if (!filterDate) {
    alert("⚠️ Please select a date to filter!");
    return;
  }
  const filtered = events.filter(
    (ev) => ev.date === new Date(filterDate).toLocaleDateString()
  );
  displayEvents(filtered);
}

// 🔹 Search by Title
function searchEvents() {
  const query = document.getElementById("searchBox").value.toLowerCase();
  const filtered = events.filter((ev) =>
    ev.title.toLowerCase().includes(query)
  );
  displayEvents(filtered);
}

// 🔹 Delete Event
function deleteEvent(id) {
  events = events.filter((ev) => ev.id !== id);
  displayEvents(events);
}

// 🔹 Edit Event
function editEvent(id) {
  const event = events.find((ev) => ev.id === id);
  if (!event) return;

  document.getElementById("title").value = event.title;
  const parts = event.date.split("/");
  const formattedDate = `${parts[2]}-${parts[0].padStart(2,"0")}-${parts[1].padStart(2,"0")}`;
  document.getElementById("date").value = formattedDate;
  document.getElementById("time").value = event.time;

  deleteEvent(id); // remove old entry until re-added
}
