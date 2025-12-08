import { BiBarChartAlt2, BiCodeAlt, BiServer } from "react-icons/bi";
import { FaCloud, FaDatabase, FaGithub, FaTools } from "react-icons/fa";
import { GiLockedFortress } from "react-icons/gi";
import { MdPhoneIphone } from "react-icons/md";

export const devPrepData = [
  {
    category: "Frontend Development",
    icon: BiCodeAlt,
    topics: [
      {
        name: "HTML-CSS",
        questions: [
          {
            id: 1,
            question: "What is the box model in CSS?",
            answer: "It consists of content, padding, border, and margin.",
          },
          {
            id: 2,
            question: "What does semantic HTML mean?",
            answer:
              "Using HTML elements that clearly describe their meaning (like <article>, <header>, <footer>).",
          },
          {
            id: 3,
            question:
              "What is the difference between inline, inline-block, and block elements?",
            answer:
              "Inline doesn’t start on a new line, block takes full width, and inline-block behaves like inline but allows block features.",
          },
          {
            id: 4,
            question:
              "What is the difference between relative, absolute, fixed, and sticky positioning?",
            answer:
              "Relative is positioned relative to itself, absolute relative to its parent, fixed relative to viewport, and sticky toggles between relative and fixed.",
          },
          {
            id: 5,
            question:
              "What is the difference between em, rem, %, and px units in CSS?",
            answer:
              "em is relative to parent font-size, rem is relative to root, % is relative to parent container, px is absolute.",
          },
          {
            id: 6,
            question:
              "What is the difference between inline styles and external CSS?",
            answer:
              "Inline styles are written in the element’s style attribute, external CSS is in a separate stylesheet applied to multiple elements.",
          },
          {
            id: 7,
            question: "What are pseudo-classes in CSS?",
            answer:
              "Selectors that define a special state of an element, like :hover, :focus, :first-child.",
          },
          {
            id: 8,
            question:
              "What is the difference between relative length units (%, em, rem) and absolute units (px, cm)?",
            answer:
              "Relative units scale with parent or root, absolute units remain fixed regardless of parent or viewport.",
          },
          {
            id: 9,
            question:
              "What is the difference between display: none and visibility: hidden?",
            answer:
              "display: none removes the element completely, visibility: hidden keeps it in layout but makes it invisible.",
          },
          {
            id: 10,
            question: "What is the difference between flexbox and grid in CSS?",
            answer:
              "Flexbox is 1D layout (row/column), grid is 2D (rows and columns).",
          },
          {
            id: 11,
            question: "What is the box model in CSS?",
            answer: "It consists of content, padding, border, and margin.",
          },
          {
            id: 12,
            question:
              "What is the difference between inline, block, and inline-block elements?",
            answer:
              "Inline does not start on a new line, block takes the full width, inline-block behaves like inline but allows setting width and height.",
          },
        ],
      },
      {
        name: "React Basics",
        questions: [
          {
            id: 1,
            question: "What is JSX?",
            answer:
              "JSX is a syntax extension for JavaScript that lets you write HTML in React.",
          },
          {
            id: 2,
            question: "What is useState?",
            answer:
              "useState is a React hook that lets you add state to functional components.",
          },
          {
            id: 3,
            question: "What is the Virtual DOM?",
            answer:
              "A lightweight copy of the real DOM that React uses to improve performance by updating only changed elements.",
          },
          {
            id: 4,
            question: "What are React props?",
            answer:
              "Props are inputs to a component, used to pass data from parent to child.",
          },
          {
            id: 5,
            question: "What is the difference between state and props?",
            answer:
              "Props are read-only and passed from parent, state is managed inside a component.",
          },
          {
            id: 6,
            question: "What is useEffect used for?",
            answer:
              "It is a hook for handling side effects like fetching data, subscriptions, or DOM updates.",
          },
          {
            id: 7,
            question:
              "What is the difference between controlled and uncontrolled components?",
            answer:
              "Controlled components use React state to manage inputs, uncontrolled components use refs.",
          },
          {
            id: 8,
            question: "What is React Router?",
            answer:
              "A library for handling navigation and routing in React applications.",
          },
          {
            id: 9,
            question:
              "What is the difference between functional and class components?",
            answer:
              "Functional components are plain JS functions with hooks, class components use lifecycle methods and this keyword.",
          },
          {
            id: 10,
            question: "What are React fragments?",
            answer:
              "A wrapper like <>...</> that lets you group elements without adding extra nodes to the DOM.",
          },
          {
            id: 11,
            question: "What is useState?",
            answer:
              "useState is a React hook that lets you add state to functional components.",
          },
          {
            id: 12,
            question: "What is the virtual DOM?",
            answer:
              "The virtual DOM is a lightweight copy of the real DOM that React uses to update UI efficiently.",
          },
        ],
      },
      {
        name: "JavaScript Fundamentals",
        questions: [
          {
            id: 1,
            question: "What is a closure in JavaScript?",
            answer:
              "A closure is when a function has access to its own scope, the outer function’s scope, and the global scope.",
          },
          {
            id: 2,
            question: "What is the difference between == and ===?",
            answer:
              "== checks for value equality, === checks for value and type.",
          },
          {
            id: 3,
            question: "What is hoisting in JavaScript?",
            answer:
              "Hoisting is JavaScript’s behavior of moving variable and function declarations to the top of scope before execution.",
          },
          {
            id: 4,
            question: "What is the difference between var, let, and const?",
            answer:
              "var is function-scoped, let and const are block-scoped. const cannot be reassigned.",
          },
          {
            id: 5,
            question: "What are JavaScript data types?",
            answer:
              "Primitive types (string, number, boolean, null, undefined, symbol, bigint) and objects.",
          },
          {
            id: 6,
            question: "What is an arrow function?",
            answer:
              "A shorter syntax for writing functions, does not bind its own this keyword.",
          },
          {
            id: 7,
            question:
              "What is the difference between synchronous and asynchronous JavaScript?",
            answer:
              "Synchronous runs line by line, asynchronous allows non-blocking operations using callbacks, promises, or async/await.",
          },
          {
            id: 8,
            question: "What are higher-order functions?",
            answer:
              "Functions that take other functions as arguments or return functions.",
          },
          {
            id: 9,
            question: "What is the difference between null and undefined?",
            answer:
              "null is an assigned empty value, undefined means a variable has been declared but not assigned a value.",
          },
          {
            id: 10,
            question: "What is event bubbling in JavaScript?",
            answer:
              "When an event starts from the target element and bubbles up to its ancestors unless stopped.",
          },
          {
            id: 11,
            question: "What is a closure in JavaScript?",
            answer:
              "A closure is when a function has access to its own scope, the outer function’s scope, and the global scope.",
          },
          {
            id: 12,
            question: "What is hoisting in JavaScript?",
            answer:
              "Hoisting is JavaScript’s default behavior of moving declarations to the top of the scope before code execution.",
          },
        ],
      },
    ],
  },
  {
    category: "Backend Development",
    icon: BiServer,
    topics: [
      {
        name: "Node.js",
        questions: [
          {
            id: 1,
            question: "What is Node.js?",
            answer:
              "Node.js is a JavaScript runtime built on Chrome's V8 engine, used to build server-side applications.",
          },
          {
            id: 2,
            question: "What is middleware in Express.js?",
            answer:
              "Functions that execute during the lifecycle of a request to the Express server.",
          },
          {
            id: 3,
            question: "What is npm?",
            answer:
              "npm (Node Package Manager) is a package manager for JavaScript, used to install and manage libraries.",
          },
          {
            id: 4,
            question:
              "What is the difference between Node.js and JavaScript in the browser?",
            answer:
              "JavaScript in the browser runs in the client environment, whereas Node.js runs on the server.",
          },
          {
            id: 5,
            question: "What are some core modules in Node.js?",
            answer:
              "fs (file system), http, path, os, and events are some core modules in Node.js.",
          },
          {
            id: 6,
            question: "What is the event loop in Node.js?",
            answer:
              "The event loop handles asynchronous callbacks in Node.js, allowing non-blocking I/O operations.",
          },
          {
            id: 7,
            question: "How does Node.js handle concurrency?",
            answer:
              "Node.js handles concurrency using a single-threaded event loop with asynchronous callbacks.",
          },
          {
            id: 8,
            question:
              "What is the difference between require() and import in Node.js?",
            answer:
              "require() is CommonJS syntax used in Node.js, while import is ES6 module syntax.",
          },
          {
            id: 9,
            question: "What is a callback in Node.js?",
            answer:
              "A callback is a function passed as an argument to another function, executed after an asynchronous operation completes.",
          },
          {
            id: 10,
            question: "What is a promise in Node.js?",
            answer:
              "A promise represents the eventual completion (or failure) of an asynchronous operation and its resulting value.",
          },
          {
            id: 11,
            question:
              "What is the difference between process.nextTick() and setImmediate()?",
            answer:
              "process.nextTick() queues a function to run after the current operation, before the event loop continues, while setImmediate() queues it to run in the next iteration of the event loop.",
          },
          {
            id: 12,
            question:
              "What is the difference between cluster and child_process in Node.js?",
            answer:
              "cluster is used to create multiple processes to handle load on multiple CPU cores, while child_process is used to spawn separate processes for specific tasks.",
          },
        ],
      },
      {
        name: "APIs & REST",
        questions: [
          {
            id: 1,
            question: "What is REST?",
            answer:
              "REST is an architectural style for building web services using standard HTTP methods.",
          },
          {
            id: 2,
            question: "What is CORS?",
            answer:
              "CORS (Cross-Origin Resource Sharing) is a mechanism to allow or restrict requested resources on a web server.",
          },
          {
            id: 3,
            question: "What are the common HTTP methods used in REST?",
            answer:
              "GET, POST, PUT, PATCH, DELETE, and OPTIONS are common HTTP methods used in REST.",
          },
          {
            id: 4,
            question: "What is an API endpoint?",
            answer:
              "An endpoint is a specific URL where an API can access resources and perform operations.",
          },
          {
            id: 5,
            question: "What is the difference between REST and SOAP?",
            answer:
              "REST is lightweight and uses HTTP methods, while SOAP is a protocol using XML for messaging.",
          },
          {
            id: 6,
            question: "What is the difference between PUT and PATCH?",
            answer:
              "PUT replaces the entire resource, while PATCH updates only the specified fields of a resource.",
          },
          {
            id: 7,
            question: "What is rate limiting in APIs?",
            answer:
              "Rate limiting restricts the number of API requests a client can make in a given time period.",
          },
          {
            id: 8,
            question: "What is authentication in APIs?",
            answer:
              "Authentication verifies the identity of a client requesting access to an API.",
          },
          {
            id: 9,
            question: "What is the difference between API and WebSocket?",
            answer:
              "APIs are request-response based, while WebSockets allow real-time, two-way communication.",
          },
          {
            id: 10,
            question: "What is JSON and why is it commonly used in APIs?",
            answer:
              "JSON (JavaScript Object Notation) is a lightweight data format used for transmitting data between client and server because it is easy to read and parse.",
          },
          {
            id: 11,
            question: "What is HATEOAS in REST APIs?",
            answer:
              "HATEOAS (Hypermedia as the Engine of Application State) is a constraint of REST where clients navigate the API dynamically through links provided in responses.",
          },
          {
            id: 12,
            question: "What is API versioning and why is it important?",
            answer:
              "API versioning allows changes to an API without breaking existing clients, ensuring backward compatibility.",
          },
        ],
      },
    ],
  },
  {
    category: "Database Basics",
    icon: FaDatabase,
    topics: [
      {
        name: "SQL",
        questions: [
          {
            id: 1,
            question: "What does SQL stand for?",
            answer: "Structured Query Language.",
          },
          {
            id: 2,
            question: "What is a primary key?",
            answer: "A field in a table which uniquely identifies each row.",
          },
          {
            id: 3,
            question: "What is a foreign key?",
            answer:
              "A field in one table that refers to the primary key in another table.",
          },
          {
            id: 4,
            question:
              "What is the difference between INNER JOIN and LEFT JOIN?",
            answer:
              "INNER JOIN returns matching rows from both tables; LEFT JOIN returns all rows from the left table and matched rows from the right table.",
          },
          {
            id: 5,
            question: "What is normalization in SQL?",
            answer:
              "The process of organizing data to reduce redundancy and improve data integrity.",
          },
          {
            id: 6,
            question: "What is a UNIQUE constraint?",
            answer: "Ensures that all values in a column are distinct.",
          },
          {
            id: 7,
            question: "What is the difference between DELETE and TRUNCATE?",
            answer:
              "DELETE removes rows based on a condition and can be rolled back; TRUNCATE removes all rows and cannot be rolled back.",
          },
          {
            id: 8,
            question: "What is an index in SQL?",
            answer:
              "A database structure that improves the speed of data retrieval operations.",
          },
          {
            id: 9,
            question: "What is a VIEW in SQL?",
            answer:
              "A virtual table created by a query that can be used like a real table.",
          },
          {
            id: 10,
            question: "What is a stored procedure?",
            answer:
              "A set of SQL statements stored in the database that can be executed repeatedly.",
          },
          {
            id: 11,
            question: "What is a transaction in SQL?",
            answer:
              "A sequence of SQL operations performed as a single logical unit of work, which can be committed or rolled back.",
          },
          {
            id: 12,
            question: "What are aggregate functions in SQL?",
            answer:
              "Functions that perform calculations on multiple rows and return a single value, e.g., SUM, AVG, COUNT, MIN, MAX.",
          },
        ],
      },
      {
        name: "NoSQL",
        questions: [
          {
            id: 1,
            question: "What is NoSQL?",
            answer:
              "A type of database that stores data in a format other than relational tables.",
          },
          {
            id: 2,
            question: "Name one popular NoSQL database.",
            answer: "MongoDB.",
          },
          {
            id: 3,
            question: "What are the types of NoSQL databases?",
            answer:
              "Document-based, key-value, column-family, and graph databases.",
          },
          {
            id: 4,
            question: "What is a document in a document-based NoSQL database?",
            answer:
              "A data structure that stores information as key-value pairs, often in JSON format.",
          },
          {
            id: 5,
            question: "What is the difference between SQL and NoSQL?",
            answer:
              "SQL is relational and structured; NoSQL is non-relational and can handle unstructured or semi-structured data.",
          },
          {
            id: 6,
            question: "What is sharding in NoSQL databases?",
            answer:
              "A method of distributing data across multiple machines to improve scalability.",
          },
          {
            id: 7,
            question: "What is a key-value store?",
            answer:
              "A NoSQL database that stores data as a collection of key-value pairs, like Redis.",
          },
          {
            id: 8,
            question: "What is eventual consistency?",
            answer:
              "A consistency model in NoSQL databases where updates propagate asynchronously and the data eventually becomes consistent.",
          },
          {
            id: 9,
            question: "What is denormalization in NoSQL?",
            answer:
              "The process of combining related data into a single document or table to improve read performance.",
          },
          {
            id: 10,
            question: "What is a collection in MongoDB?",
            answer: "A group of MongoDB documents, similar to a table in SQL.",
          },
          {
            id: 11,
            question:
              "What is the difference between a document and a collection?",
            answer:
              "A document is a single record with key-value pairs; a collection is a group of documents.",
          },
          {
            id: 12,
            question: "What is a graph database used for?",
            answer:
              "A type of NoSQL database used to represent and query relationships between entities, e.g., Neo4j.",
          },
        ],
      },
    ],
  },
  {
    category: "Git & GitHub",
    icon: FaGithub,
    topics: [
      {
        name: "Version Control Basics",
        questions: [
          {
            id: 1,
            question: "What is Git?",
            answer:
              "Git is a distributed version control system to track changes in source code.",
          },
          {
            id: 2,
            question: "What does git clone do?",
            answer:
              "It creates a copy of a remote repository to your local machine.",
          },
          {
            id: 3,
            question: "What is a repository in Git?",
            answer:
              "A repository (repo) is a storage space for your project files and their revision history.",
          },
          {
            id: 4,
            question: "What is the difference between git fetch and git pull?",
            answer:
              "git fetch downloads changes from the remote repo but doesn’t merge them; git pull fetches and merges changes into your current branch.",
          },
          {
            id: 5,
            question: "What is a branch in Git?",
            answer:
              "A branch is a separate line of development in a repository, allowing multiple features or fixes to be worked on simultaneously.",
          },
          {
            id: 6,
            question: "What does git merge do?",
            answer:
              "git merge integrates changes from one branch into another.",
          },
          {
            id: 7,
            question:
              "What is the difference between git merge and git rebase?",
            answer:
              "git merge combines histories and creates a merge commit; git rebase moves your commits onto another base, creating a linear history.",
          },
          {
            id: 8,
            question: "What is git commit?",
            answer:
              "git commit saves changes to the local repository with a descriptive message.",
          },
          {
            id: 9,
            question: "What is git status used for?",
            answer:
              "It shows the state of your working directory and staging area, indicating modified, staged, and untracked files.",
          },
          {
            id: 10,
            question: "What is the difference between git add and git commit?",
            answer:
              "git add stages changes to be included in the next commit; git commit records the staged changes in the repository.",
          },
          {
            id: 11,
            question: "What is git push?",
            answer:
              "git push uploads local repository changes to a remote repository.",
          },
          {
            id: 12,
            question: "What is git pull request (PR)?",
            answer:
              "A pull request is a request to merge changes from one branch or fork into another, typically reviewed before merging in collaborative projects.",
          },
        ],
      },
    ],
  },
  {
    category: "Mobile Development",
    icon: MdPhoneIphone,
    topics: [
      {
        name: "React Native",
        questions: [
          {
            id: 1,
            question: "What is React Native?",
            answer: "A framework that allows building mobile apps using React.",
          },
          {
            id: 2,
            question: "Can you use native device features with React Native?",
            answer: "Yes, using APIs or third-party libraries like Expo.",
          },
          {
            id: 3,
            question: "What is the difference between React and React Native?",
            answer:
              "React is for building web applications, while React Native is for building mobile apps using native components.",
          },
          {
            id: 4,
            question: "What are components in React Native?",
            answer:
              "Components are reusable building blocks in React Native, like View, Text, Image, and custom components.",
          },
          {
            id: 5,
            question:
              "What is the difference between a class component and a functional component?",
            answer:
              "Class components use ES6 classes and can have lifecycle methods; functional components are simpler and can use hooks.",
          },
          {
            id: 6,
            question: "What are React Native hooks?",
            answer:
              "Hooks are functions like useState and useEffect that let you manage state and side effects in functional components.",
          },
          {
            id: 7,
            question: "What is the role of the StyleSheet in React Native?",
            answer:
              "StyleSheet is used to define and organize styles for components in a structured and optimized way.",
          },
          {
            id: 8,
            question: "What is the difference between ScrollView and FlatList?",
            answer:
              "ScrollView renders all items at once, suitable for small lists; FlatList renders items lazily, suitable for long lists for better performance.",
          },
          {
            id: 9,
            question: "What is Expo in React Native?",
            answer:
              "Expo is a framework and platform that simplifies building, deploying, and testing React Native apps.",
          },
          {
            id: 10,
            question: "How do you handle navigation in React Native?",
            answer:
              "Using libraries like React Navigation or React Native Navigation to move between screens and pass data.",
          },
          {
            id: 11,
            question: "How do you make React Native apps performant?",
            answer:
              "Use FlatList for long lists, avoid unnecessary re-renders, use memoization, and optimize images and assets.",
          },
          {
            id: 12,
            question: "Can React Native apps run on both iOS and Android?",
            answer:
              "Yes, React Native allows building cross-platform apps for both iOS and Android from a single codebase.",
          },
        ],
      },
    ],
  },
  {
    category: "Cybersecurity",
    icon: GiLockedFortress,
    topics: [
      {
        name: "Security Basics",
        questions: [
          {
            id: 1,
            question: "What is XSS?",
            answer:
              "Cross-Site Scripting — a vulnerability that allows attackers to inject malicious scripts into websites.",
          },
          {
            id: 2,
            question: "What is HTTPS?",
            answer:
              "Hypertext Transfer Protocol Secure — it encrypts data between browser and server.",
          },
          {
            id: 3,
            question: "What is SQL Injection?",
            answer:
              "A security vulnerability that allows attackers to manipulate SQL queries to access or modify the database.",
          },
          {
            id: 4,
            question: "What is CSRF?",
            answer:
              "Cross-Site Request Forgery — an attack that tricks a user into performing actions on a website without their consent.",
          },
          {
            id: 5,
            question: "What is a firewall?",
            answer:
              "A network security system that monitors and controls incoming and outgoing traffic based on security rules.",
          },
          {
            id: 6,
            question: "What is encryption?",
            answer:
              "The process of converting data into a coded format to prevent unauthorized access.",
          },
          {
            id: 7,
            question: "What is authentication?",
            answer:
              "The process of verifying the identity of a user, device, or application.",
          },
          {
            id: 8,
            question: "What is authorization?",
            answer:
              "The process of granting or denying access to resources based on a user's identity and permissions.",
          },
          {
            id: 9,
            question: "What is two-factor authentication (2FA)?",
            answer:
              "A security method that requires two forms of verification to access an account, such as a password and a one-time code.",
          },
          {
            id: 10,
            question: "What is a security vulnerability?",
            answer:
              "A flaw or weakness in a system that can be exploited to compromise confidentiality, integrity, or availability.",
          },
          {
            id: 11,
            question: "What is HTTPS certificate?",
            answer:
              "A digital certificate that verifies the identity of a website and enables encrypted connections via SSL/TLS.",
          },
          {
            id: 12,
            question: "What is a DDoS attack?",
            answer:
              "Distributed Denial of Service — an attack where multiple systems overwhelm a target server with traffic, causing downtime.",
          },
        ],
      },
    ],
  },
  {
    category: "Data Analysis",
    icon: BiBarChartAlt2,
    topics: [
      {
        name: "pandas & NumPy",
        questions: [
          {
            id: 1,
            question: "What is pandas used for?",
            answer: "Data manipulation and analysis in Python.",
          },
          {
            id: 2,
            question: "What is NumPy good for?",
            answer: "Efficient numerical computations and array handling.",
          },
          {
            id: 3,
            question: "What are Series in pandas?",
            answer:
              "One-dimensional labeled arrays capable of holding any data type.",
          },
          {
            id: 4,
            question: "What are DataFrames in pandas?",
            answer:
              "Two-dimensional labeled data structures, like a table with rows and columns.",
          },
          {
            id: 5,
            question: "How do you create a NumPy array?",
            answer:
              "Using np.array(), np.zeros(), np.ones(), or np.arange() functions.",
          },
          {
            id: 6,
            question:
              "What is the difference between pandas Series and NumPy array?",
            answer:
              "Series have labels (index) and support heterogeneous data; NumPy arrays are homogeneous and index-based only.",
          },
          {
            id: 7,
            question: "What is vectorization in NumPy?",
            answer:
              "Applying operations to entire arrays without using explicit loops, which improves performance.",
          },
          {
            id: 8,
            question: "How do you select a column in a pandas DataFrame?",
            answer: "Using df['column_name'] or df.column_name syntax.",
          },
          {
            id: 9,
            question: "What is broadcasting in NumPy?",
            answer:
              "Automatically expanding smaller arrays to match the shape of larger arrays for arithmetic operations.",
          },
          {
            id: 10,
            question: "How do you handle missing data in pandas?",
            answer:
              "Using methods like df.dropna() to remove or df.fillna() to fill missing values.",
          },
          {
            id: 11,
            question: "What is the difference between loc and iloc in pandas?",
            answer:
              "loc selects data by label, while iloc selects data by integer index positions.",
          },
          {
            id: 12,
            question: "How can you perform element-wise operations in NumPy?",
            answer:
              "Using arithmetic operators directly on arrays, like a + b or a * b.",
          },
        ],
      },
    ],
  },
  {
    category: "DevOps & Cloud",
    icon: FaCloud,
    topics: [
      {
        name: "Docker & Deployment",
        questions: [
          {
            id: 1,
            question: "What is Docker?",
            answer:
              "Docker is a tool to package applications and their dependencies into containers.",
          },
          {
            id: 2,
            question: "What is CI/CD?",
            answer:
              "Continuous Integration / Continuous Deployment — automating code integration and delivery.",
          },
          {
            id: 3,
            question: "What is a Docker container?",
            answer:
              "A lightweight, standalone, and executable package that includes an application and its dependencies.",
          },
          {
            id: 4,
            question: "What is a Docker image?",
            answer:
              "A read-only template used to create containers, containing the application code and environment.",
          },
          {
            id: 5,
            question:
              "What is the difference between Docker container and virtual machine?",
            answer:
              "Containers share the host OS kernel and are lightweight, while VMs include a full OS and are heavier.",
          },
          {
            id: 6,
            question: "What is Docker Compose?",
            answer:
              "A tool to define and manage multi-container Docker applications using a YAML file.",
          },
          {
            id: 7,
            question: "What is the purpose of a Dockerfile?",
            answer:
              "A Dockerfile contains instructions to build a Docker image.",
          },
          {
            id: 8,
            question: "What is a registry in Docker?",
            answer:
              "A service for storing and distributing Docker images, like Docker Hub or a private registry.",
          },
          {
            id: 9,
            question: "What is the difference between CI and CD?",
            answer:
              "CI automates the integration and testing of code changes, while CD automates deployment to production.",
          },
          {
            id: 10,
            question: "What is rolling deployment?",
            answer:
              "A deployment strategy where new versions are gradually rolled out while old versions are phased out.",
          },
          {
            id: 11,
            question: "What is container orchestration?",
            answer:
              "The automated management, scaling, and networking of containers, often using tools like Kubernetes.",
          },
          {
            id: 12,
            question: "Why use Docker in development and production?",
            answer:
              "Docker ensures consistency across environments, simplifies dependency management, and improves scalability and deployment.",
          },
        ],
      },
    ],
  },
  {
    category: "Frontend Tools",
    icon: FaTools,
    topics: [
      {
        name: "Figma & API Basics",
        questions: [
          {
            id: 1,
            question: "What is Figma used for?",
            answer: "UI/UX design and prototyping.",
          },
          {
            id: 2,
            question: "What is an API?",
            answer:
              "An interface that allows two software systems to communicate.",
          },
          {
            id: 3,
            question: "What is the difference between UI and UX?",
            answer:
              "UI (User Interface) is the visual design of an app, while UX (User Experience) is the overall feel and usability.",
          },
          {
            id: 4,
            question: "What is a wireframe in Figma?",
            answer:
              "A low-fidelity visual representation of a user interface showing layout and structure.",
          },
          {
            id: 5,
            question: "What is a prototype in Figma?",
            answer:
              "An interactive model of the app or website used to demonstrate functionality and user flow.",
          },
          {
            id: 6,
            question: "What are Figma components?",
            answer:
              "Reusable UI elements in Figma that can be used across multiple frames or designs.",
          },
          {
            id: 7,
            question: "What is REST API?",
            answer:
              "A type of API that follows REST architectural principles, using HTTP methods for communication.",
          },
          {
            id: 8,
            question: "What is the difference between GET and POST requests?",
            answer:
              "GET requests retrieve data from a server, while POST requests send data to a server.",
          },
          {
            id: 9,
            question: "What is an API endpoint?",
            answer:
              "A specific URL where an API can access a particular resource or service.",
          },
          {
            id: 10,
            question: "What is authentication in APIs?",
            answer:
              "The process of verifying the identity of a client requesting access to an API.",
          },
          {
            id: 11,
            question: "What is the difference between public and private APIs?",
            answer:
              "Public APIs are accessible by anyone, while private APIs require authentication and are restricted to authorized users.",
          },
          {
            id: 12,
            question: "What is Figma collaboration?",
            answer:
              "The ability for multiple designers or stakeholders to work on the same Figma file in real time.",
          },
        ],
      },
    ],
  },
];
