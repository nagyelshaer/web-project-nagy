document.getElementById("registerForm").addEventListener("submit", function(e){
  e.preventDefault();

  const student = {
    name: name.value,
    id: studentId.value,
    email: email.value
  };

  sessionStorage.setItem("student", JSON.stringify(student));
  alert("Registration successful!");
});
