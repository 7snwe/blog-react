import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function PostDetails() {
  const { id } = useParams();          // جلب id من الرابط
  const navigate = useNavigate();      // للتنقّل
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
  const fetchPostDetails = async () => {
    try {
      setLoading(true);
      setError(null);

      const postRes = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`
      );
      if (!postRes.ok) throw new Error('فشل في جلب المقال');
      const postData = await postRes.json();

      const commentsRes = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}/comments`
      );
      if (!commentsRes.ok) throw new Error('فشل في جلب التعليقات');
      const commentsData = await commentsRes.json();

      setPost(postData);
      setComments(commentsData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchPostDetails();
}, [id]);
  if (loading) return <p>جاري التحميل...</p>;
  if (error) return <p>حدث خطأ: {error}</p>;
  if (!post) return <p>المقال غير موجود</p>;

  return (
    <div className="container">
     
      <button onClick={() => navigate(-1)} style={{ marginBottom: '20px' }}>
        ⬅ رجوع
      </button>

      
      <h2>{post.title}</h2>
      <p>{post.body}</p>

      <hr style={{ margin: '20px 0' }} />

      
      <h3>التعليقات 💬</h3>

      {comments.length === 0 && <p>لا توجد تعليقات</p>}

      {comments.map(comment => (
        <div key={comment.id} className="comment">
          <strong>{comment.email}</strong>
          <p>{comment.body}</p>
        </div>
      ))}
    </div>
  );
}

export default PostDetails;
