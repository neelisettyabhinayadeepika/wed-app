
export const handleLogin = async (
  email,
  password,
  login,
  navigate
) => {
  try {
    const res = await fetch("http://localhost:5000/users");

    if (!res.ok) {
      throw new Error("Failed to fetch users");
    }

    const users = await res.json();

    const foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!foundUser) {
      alert("Invalid email or password");
      return;
    }

    login(foundUser);
    navigate("/dashboard");
  } catch (err) {
    console.error(err);
    alert("Error fetching user data");
  }
};