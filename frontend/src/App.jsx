import { useState, useEffect } from 'react';

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');
  const [error, setError] = useState(null);

  const fetchPosts = () => {
    fetch('/api/posts')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => setPosts(data))
      .catch(error => setError(error.toString()));
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    fetch('/api/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        title,
        content,
        author,
      })
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(() => {
        fetchPosts();
        setTitle('');
        setContent('');
        setAuthor('');
      })
      .catch(error => setError(error.toString()));
  };

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h2>Create a new post</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input type="text" id="title" name="title" value={title} onChange={e => setTitle(e.target.value)} />
        <br />
        <label htmlFor="content">Content</label>
        <textarea id="content" name="content" value={content} onChange={e => setContent(e.target.value)}></textarea>
        <br />
        <label htmlFor="author">Author</label>
        <input type="text" id="author" name="author" value={author} onChange={e => setAuthor(e.target.value)} />
        <br />
        <input type="submit" value="Create Post" />
      </form>

      <h2>Posts</h2>
      {posts.map(post => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
          <p>by {post.author} on {post.date_posted}</p>
        </div>
      ))}
    </div>
  );
}

export default App;