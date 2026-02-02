import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddPost() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const navigate = useNavigate(); // أداة التنقل

  const handleSubmit = (e) => {
    e.preventDefault(); 
    
    // إرسال البيانات
    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      body: JSON.stringify({ title, body, userId: 1 }),
      headers: { 'Content-type': 'application/json; charset=UTF-8' },
    })
    .then(() => {
      alert('تمت إضافة المقالة بنجاح ');
      
      navigate('/'); 
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        placeholder="عنوان المقال" 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
      />
      <textarea 
        placeholder="محتوى المقال" 
        value={body} 
        onChange={(e) => setBody(e.target.value)} 
      />
      <button type="submit">إضافة المقال</button>
    </form>
  );
}
export default AddPost;