function validateForm() {
  const name = document.querySelector("[name='name']").value.trim();
  const email = document.querySelector("[name='email']").value.trim();
  const message = document.querySelector("[name='message']").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("All fields are required!");
    return false;
  }
  return true;
}