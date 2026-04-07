import { useState } from "react";

export default function PostList() {
  const [posts, setPosts] = useState(["글1", "글2", "글3"]);

  function addPost() {
    setPosts((prev) => (prev.includes("글4") ? prev : [...prev, "글4"]));
  }

  return (
    <section>
      <h2>Posts</h2>
      <button type="button" onClick={addPost}>
        글4 추가
      </button>

      {posts.length > 0 ? (
        <ul>
          {posts.map((post) => (
            <li key={post}>{post}</li>
          ))}
        </ul>
      ) : (
        <p>데이터가 없습니다.</p>
      )}
    </section>
  );
}
