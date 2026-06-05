import { useEffect, useRef, useState } from "react";

export default function InfiniteScroll() {
  const sentinelRef = useRef(null);
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const[loading,setLoading] = useState(false)

  const fetchPosts = async (page) => {
    setLoading(true)
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/posts?_limit=10&_page=${page}`
    );
    const data = await res.json();

    setPosts((prev) => [...prev, ...data]);

    setLoading(true)
  };

  useEffect(() => {
    fetchPosts(page);
  }, [page]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {

      const entry = entries[0];

      if (entry.isIntersecting) {
        console.log("Load more called...");
        setPage((prev) => prev + 1);
      }
    });

    if (sentinelRef.current){
      observer.observe(sentinelRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div>
      <h1>Infinite Scroll List</h1>
      {posts.map((post) => (
        <div key={post.id}>
          <p>{post.title}</p>
          <p>{post.body}</p>
        </div>
      ))}

      {loading && <p>Loading...</p>}

      <p ref={sentinelRef}>Load more...</p>
    </div>
  );
}
