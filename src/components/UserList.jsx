import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";
function UserList() {
  const [userdata, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const url = "http://localhost:3000/users";
  useEffect(() => {
    setLoading(true);
    getUserData();
  }, []);
  const getUserData = async () => {
    let response = await fetch(url);
    response = await response.json();
    setUserData(response);
    setLoading(false);
  };
  const deleteUser = async (id) => {
    let response = await fetch(url + "/" + id, {
      method: "delete",
    });
    response = await response.json();
    if (response) {
      alert("Record deleted");
      getUserData();
    }
  };
  const editUser = (id) => {
    navigate("edit/" + id);
  };
  return (
    <div>
      <ul className="list-container list-container-head">
        <li>Name</li>
        <li>Age</li>
        <li>Email</li>
        <li>Action</li>
      </ul>

      {!loading ? (
        userdata.map((user) => (
          <ul key={user.id} className="list-container">
            <li>{user.name}</li>
            <li>{user.age}</li>
            <li>{user.email}</li>
            <li className="btn-list">
              <button onClick={() => deleteUser(user.id)}>Delete</button>
              <button onClick={() => editUser(user.id)}>Edit</button>
            </li>
          </ul>
        ))
      ) : (
        <h1>Loading...</h1>
      )}
    </div>
  );
}
export default UserList;
