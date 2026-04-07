import { useEffect, useState } from "react";
import User from "./User.jsx";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://jsonplaceholder.typicode.com/users", {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setUsers(Array.isArray(data) ? data : []);
        setHasError(false);
      })
      .catch((err) => {
        if (err?.name !== "AbortError") {
          setUsers([]);
          setHasError(true);
        }
      })
      .finally(() => setIsLoading(false));

    return () => controller.abort();
  }, []);

  return (
    <section>
      <h2>Users</h2>
      {isLoading ? (
        <p>로딩 중...</p>
      ) : hasError ? (
        <p>에러 발생!</p>
      ) : users.length > 0 ? (
        <ul>
          {users.map((u) => (
            <User key={u.id} user={u} />
          ))}
        </ul>
      ) : (
        <p>데이터가 없습니다.</p>
      )}
    </section>
  );
}
