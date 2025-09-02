'use strict';

const e = React.createElement;

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = { posts: [], title: '', content: '', author: '', error: null };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  componentDidMount() {
    this.fetchPosts();
  }

  fetchPosts() {
    fetch('/posts_json/')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => this.setState({ posts: data }))
      .catch(error => this.setState({ error: error.toString() }));
  }

  handleChange(event) {
    this.setState({ [event.target.name]: event.target.value });
  }

  handleSubmit(event) {
    event.preventDefault();
    const { title, content, author } = this.state;
    fetch('/posts/', {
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
        this.fetchPosts();
        this.setState({ title: '', content: '', author: '' });
      })
      .catch(error => this.setState({ error: error.toString() }));
  }

  render() {
    if (this.state.error) {
      return e('div', null, `Error: ${this.state.error}`);
    }

    return e(
      'div',
      null,
      e('h2', null, 'Create a new post (from React)'),
      e(
        'form',
        { onSubmit: this.handleSubmit },
        e('label', { htmlFor: 'title' }, 'Title'),
        e('input', { type: 'text', id: 'title', name: 'title', value: this.state.title, onChange: this.handleChange }),
        e('br'),
        e('label', { htmlFor: 'content' }, 'Content'),
        e('textarea', { id: 'content', name: 'content', value: this.state.content, onChange: this.handleChange }),
        e('br'),
        e('label', { htmlFor: 'author' }, 'Author'),
        e('input', { type: 'text', id: 'author', name: 'author', value: this.state.author, onChange: this.handleChange }),
        e('br'),
        e('input', { type: 'submit', value: 'Create Post' })
      ),
      e('h2', null, 'Posts (from React)'),
      this.state.posts.map(post => {
        return e(
          'div',
          { key: post.id },
          e('h3', null, post.title),
          e('p', null, post.content),
          e('p', null, `by ${post.author} on ${post.date_posted}`)
        );
      })
    );
  }
}

const domContainer = document.querySelector('#root');
const root = ReactDOM.createRoot(domContainer);
root.render(e(App));
