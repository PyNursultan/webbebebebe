import { useMemo, useState } from "react"
import SearchInput from "./SearchInput"
import UserList from "./UserList"
import useFetch from "../hooks/useFetch"
import { getUsers } from "../services/userService"

export default function Users() {
  const [search, setSearch] = useState("")
  const { data: users, loading, error } = useFetch(getUsers)

  const filteredUsers = useMemo(() => {
    return users.filter(user =>
      user.name.toLowerCase().includes(search.toLowerCase())
    )
  }, [users, search])

  return (
    <section>
      <SearchInput value={search} onChange={setSearch} />

      {loading && <p className="status">Loading</p>}

      {error && <p className="status error">{error}</p>}

      {!loading && !error && <UserList users={filteredUsers} />}
    </section>
  )
}
