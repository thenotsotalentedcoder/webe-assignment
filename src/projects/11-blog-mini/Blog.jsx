import { Routes, Route } from 'react-router-dom'
import BlogList from './BlogList'
import BlogPost from './BlogPost'

const posts = [
  {
    id: 1,
    title: 'Getting Started with React',
    summary: 'A beginner-friendly introduction to React and its core concepts.',
    content: 'React is a JavaScript library for building user interfaces. It was developed by Facebook and has become one of the most popular frontend tools in the world. React uses a component-based architecture, meaning UIs are built from small, reusable pieces called components. Each component manages its own state and can receive data through props. The virtual DOM makes updates efficient by only re-rendering what has changed. To get started, you can use Vite with the React template to scaffold a project in seconds.',
    author: 'Ali Fazal',
    date: 'January 10, 2026',
  },
  {
    id: 2,
    title: 'Understanding useState Hook',
    summary: 'Deep dive into the most commonly used React hook for state management.',
    content: 'The useState hook is the primary way to add state to functional components in React. It returns an array with two elements: the current state value and a function to update it. When the state update function is called, React re-renders the component with the new value. You can use useState for any type of data: strings, numbers, booleans, arrays, or objects. A key rule is to never mutate state directly — always create a new value using spread operators or array methods like map and filter.',
    author: 'Kamran Khan',
    date: 'January 25, 2026',
  },
  {
    id: 3,
    title: 'React Router v6 Explained',
    summary: 'Learn how to build multi-page React applications using React Router.',
    content: 'React Router v6 brings a simpler and more intuitive API for handling navigation in React apps. The main components are BrowserRouter, Routes, Route, Link, and NavLink. You wrap your app in BrowserRouter to enable routing. Inside, you use Routes to define your route tree and Route to match paths to components. Nested routes are now much easier — just nest Route elements inside each other. The useParams hook lets you extract URL parameters like IDs, and useNavigate gives you programmatic navigation.',
    author: 'Mahad Nazeer',
    date: 'February 5, 2026',
  },
  {
    id: 4,
    title: 'CSS Best Practices for React Apps',
    summary: 'Tips for structuring and writing maintainable CSS in React projects.',
    content: 'When styling React applications, it helps to keep one CSS file per component or page, and use descriptive class names that reflect the component structure. Avoid overly generic names like .container or .box — prefer .user-card or .nav-menu. Use CSS custom properties (variables) in :root for theme values like colors and spacing. Flexbox and Grid are your best friends for layout. Keep specificity low by avoiding deep nesting. For responsiveness, use media queries and relative units like rem and % over fixed pixels.',
    author: 'Dawood Akram',
    date: 'February 18, 2026',
  },
  {
    id: 5,
    title: 'Lifting State in React',
    summary: 'How and when to lift state to share data between sibling components.',
    content: 'Lifting state is a core React pattern where shared state is moved to the nearest common ancestor of the components that need it. Instead of duplicating state in multiple components, the parent holds the state and passes it down as props along with setter functions. This keeps the data flow predictable and unidirectional. A classic example is a shopping cart: the cart state lives in a parent component, and both the product list and cart panel receive it as props. Avoid lifting state higher than necessary to prevent unnecessary re-renders.',
    author: 'Imtiaz Khalid',
    date: 'March 1, 2026',
  },
]

function Blog() {
  return (
    <Routes>
      <Route index element={<BlogList posts={posts} />} />
      <Route path=":id" element={<BlogPost posts={posts} />} />
    </Routes>
  )
}

export default Blog
export { posts }
