document.getElementById("checkinForm").addEventListener("submit", function(e){
  e.preventDefault();

  const record = {
    classCode: classCode.value,
    date: new Date().toLocaleDateString(),
    status: "Present"
  };

  let attendance = JSON.parse(localStorage.getItem("attendance")) || [];
  attendance.push(record);
  localStorage.setItem("attendance", JSON.stringify(attendance));

  alert("Attendance recorded!");
});
