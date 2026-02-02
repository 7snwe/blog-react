import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!res.ok) throw new Error('فشل في جلب المقالات');

        const data = await res.json();
        setPosts(data.slice(0, 10));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <p>جاري تحميل المقالات... ⏳</p>;
  if (error) return <p>❌ {error}</p>;

  return (
    <div className="container">
      <h1>المقالات التقنية ✍️</h1>

      <div className="posts-list">
        {posts.map(post => (
          <div key={post.id} className="post-card">
            <h3>{post.title}</h3>
            <Link to={`/post/${post.id}`}>قراءة المزيد</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
