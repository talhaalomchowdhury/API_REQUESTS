// Part 3: The custom UserCard component
export default function UserCard({ user }) {
  return (
    <div>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <br/>
    </div>
  );
}