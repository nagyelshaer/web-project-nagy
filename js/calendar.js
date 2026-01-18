const table = document.getElementById("calendarData");
const data = JSON.parse(localStorage.getItem("attendance")) || [];

data.forEach(r => {
  table.innerHTML += `
    <tr>
      <td>${r.date}</td>
      <td>${r.classCode}</td>
      <td>${r.status}</td>
    </tr>
  `;
});
