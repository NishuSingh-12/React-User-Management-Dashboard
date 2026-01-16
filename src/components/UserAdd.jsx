import { useState } from "react";

function UserAdd() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  const createUser = async () => {
    if (!name.trim() || !age.trim() || !email.trim()) {
      alert("All fields are required");
      return;
    }

    const response = await fetch("http://localhost:3000/users", {
      method: "POST",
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
      alert("New user added");
      setName("");
      setAge("");
      setEmail("");
    }
  };

  return (
    <div className="add-user-container">
      <h1>Add New User</h1>
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        type="text"
        placeholder="Enter name"
        spellCheck="false"
      />
      <input
        value={age}
        onChange={(event) => setAge(event.target.value)}
        type="text"
        placeholder="Enter age"
      />
      <input
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        type="text"
        placeholder="Enter email"
      />
      <button onClick={createUser}>Add user</button>
    </div>
  );
}
export default UserAdd;
