import { NavLink, Route, Routes } from "react-router-dom";
import UserList from "./components/UserList";
import UserAdd from "./components/UserAdd";
import UserEdit from "./components/UserEdit";

function App() {
  return (
    <div>
      <ul className="nav-list">
        <li>
          <NavLink to="/">Users List</NavLink>
        </li>
        <li>
          <NavLink to="/adduser">Add User</NavLink>
        </li>
      </ul>
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/adduser" element={<UserAdd />} />
        <Route path="/edit/:id" element={<UserEdit />}></Route>
      </Routes>
    </div>
  );
}
export default App;
