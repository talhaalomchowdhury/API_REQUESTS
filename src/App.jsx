import { useEffect } from "react";
import { useState } from "react";
import "./App.css";
import UserCard from "./UserCard";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        console.log(response);
        const data = await response.json();
     setUsers(data);
     srtLoading(false);
      } catch (error) {
        console.log(error.message);
        setLoading(false);
      }
    };

    fetchUsers()

    console.log(users);
  }, []);
  if (loading) {
    return <h1>Kindly wait... :)</h1>
  }
  return <div>
    {users.map(user => <UserCard key={user.id} user={user} />)}
  </div>;
}