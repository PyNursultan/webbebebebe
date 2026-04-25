export async function getUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users")

  if (!response.ok) {
    throw new Error("Request failed")
  }

  return response.json()
}
