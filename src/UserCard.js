function UserCard({ user }) {
  return (
    <div>
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      <p>Username: {user.username}</p>
    </div>
  );
}
export default UserCard;