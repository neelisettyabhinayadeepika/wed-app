
export async function handleRegister(
  name,
  email,
  password,
  confirmPassword,
  navigate
) {
  if (!name || !email || !password || !confirmPassword) {
    alert("Please fill all fields");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

}