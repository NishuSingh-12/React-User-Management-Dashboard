import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function UserEdit() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const url = "http://localhost:3000/users/" + id;
  const navigate = useNavigate();

  useEffect(() => {
    getUserData();
  }, []);

  const getUserData = async () => {
    let response = await fetch(url);
    response = await response.json();
    setName(response.name);
    setAge(response.age);
    setEmail(response.email);
  };

  const updateUser = async () => {
    if (!name.trim() || !age.trim() || !email.trim()) {
      alert("All fields are required");
      return;
    }

    const response = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: name.trim(),
        age: Number(age),
        email: email.trim(),
      }),
    });

    if (response.ok) {
      alert("Details updated");
      navigate("/");
    }
  };

  return (
    <div className="add-user-container">
      <h1>Edit User Details</h1>
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        type="text"
        placeholder="User name"
        spellCheck="false"
      />
      <input
        onChange={(event) => setAge(event.target.value)}
        value={age}
        type="text"
        placeholder="User age"
      />
      <input
        onChange={(event) => setEmail(event.target.value)}
        value={email}
        type="text"
        placeholder="User email"
      />
      <button onClick={updateUser}>Update</button>
    </div>
  );
}
export default UserEdit;
