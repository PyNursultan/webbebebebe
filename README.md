# Users Search App

Simple React app for loading and searching users

## Done

- fixed data loading logic
- added loading and error states
- moved request to services
- created custom hook `useFetch`
- split UI into small components
- used `useMemo` for filtering

## Structure

```text
src/
  components/
    SearchInput.jsx
    UserList.jsx
    Users.jsx
  hooks/
    useFetch.js
  services/
    userService.js
```

## Run

```bash
npm install
npm run dev
```
