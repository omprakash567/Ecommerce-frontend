import { useEffect, useState } from "react";
import { getUsers } from "./getUsers";
import UserCard from "./UserCard";
import axios from "axios";
function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
const API_URL = "https://jsonplaceholder.typicode.com/users";
  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getUsers();   
        setUsers(data);                  
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);               
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return <p>Loading users...</p>;
  }

  return (
    <div>
      {users.slice(0, 5).map((user) => (
        <UserCard key={user.id} user={user} />   
      ))}
    </div>
  );
}
// export async function getUsers() {
//    const response = await axios.get(API_URL);
//   return response.data;
// }
export default UserList;