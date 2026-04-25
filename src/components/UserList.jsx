export default function UserList({ users }) {
  if (users.length === 0) {
    return <p className="status">Nothing found</p>
  }

  return (
    <div className="list">
      {users.map(user => (
        <div className="user" key={user.id}>
          <p className="name">{user.name}</p>
          <p className="email">{user.email}</p>
        </div>
      ))}
    </div>
  )
}
