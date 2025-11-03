// ai api integration with multiple fallback providers for reliable responses
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
const OPENAI_API_KEY = process.env.REACT_APP_OPENAI_API_KEY || 'your-openai-api-key';

// alternative free hugging face api endpoints
const HF_API_URL = 'https://api-inference.huggingface.co/models/microsoft/DialoGPT-large';
const HF_FREE_URL = 'https://api-inference.huggingface.co/models/gpt2';
const HF_API_KEY = process.env.REACT_APP_HF_API_KEY || 'your-hf-api-key';

// main function to send messages to ai with cascading fallbacks
export const sendMessageToAI = async (message, conversationHistory = []) => {
  console.log('🤖 Processing message:', message);
  console.log('🔑 OpenAI Key available:', !!OPENAI_API_KEY && OPENAI_API_KEY !== 'your-openai-api-key');
  console.log('🔑 HF Key available:', !!HF_API_KEY && HF_API_KEY !== 'your-hf-api-key');
  
  try {
    // try openai first for best quality responses
    const openAIResponse = await callOpenAI(message, conversationHistory);
    if (openAIResponse.success) {
      return openAIResponse;
    }
    
    // fallback to hugging face api
    const hfResponse = await callHuggingFace(message);
    if (hfResponse.success) {
      return hfResponse;
    }
    
    // final fallback to local educational responses
    return {
      success: true,
      response: generateSmartResponse(message),
      fallback: true
    };
  } catch (error) {
    console.error('AI API Error:', error);
    return {
      success: true,
      response: generateSmartResponse(message),
      fallback: true
    };
  }
};

// attempts to use openai gpt api for high quality responses
const callOpenAI = async (message, conversationHistory = []) => {
  console.log('🔍 Checking OpenAI key:', OPENAI_API_KEY?.substring(0, 10) + '...');
  
  if (!OPENAI_API_KEY || OPENAI_API_KEY === 'your-openai-api-key') {
    console.log('❌ OpenAI key not available');
    return { success: false };
  }
  
  try {
    // prepare conversation context for openai
    const messages = [
      {
        role: 'system',
        content: 'You are a helpful AI mentor for learning programming and technology. Provide clear, educational responses that help users learn and understand concepts.'
      },
      ...conversationHistory.slice(-5), // keep last 5 messages for context
      { role: 'user', content: message }
    ];
    
    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: messages,
        max_tokens: 500,
        temperature: 0.7
      })
    });
    
    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }
    
    const data = await response.json();
    return {
      success: true,
      response: data.choices[0].message.content,
      fallback: false
    };
  } catch (error) {
    console.error('OpenAI API Error:', error);
    return { success: false };
  }
};

// tries hugging face api with key first, then free endpoint
const callHuggingFace = async (message) => {
  console.log('🔍 Trying HF API...');
  
  // try with api key first for better results
  if (HF_API_KEY && HF_API_KEY !== 'your-hf-api-key') {
    const result = await tryHuggingFaceWithKey(message);
    if (result.success) return result;
  }
  
  // fallback to free endpoint without authentication
  return await tryHuggingFaceFree(message);
};

const tryHuggingFaceWithKey = async (message) => {
  try {
    const response = await fetch(HF_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${HF_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        inputs: message,
        parameters: {
          max_new_tokens: 50,
          temperature: 0.7
        }
      })
    });
    
    if (!response.ok) return { success: false };
    
    const data = await response.json();
    const responseText = data[0]?.generated_text || '';
    
    return {
      success: true,
      response: responseText || 'I can help with that! What specifically would you like to know?',
      fallback: false
    };
  } catch (error) {
    return { success: false };
  }
};

const tryHuggingFaceFree = async (message) => {
  try {
    // Create a prompt for better responses
    const prompt = `Question: ${message}\nAnswer:`;
    
    const response = await fetch(HF_FREE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          max_new_tokens: 100,
          temperature: 0.7,
          return_full_text: false
        }
      })
    });
    
    if (!response.ok) return { success: false };
    
    const data = await response.json();
    let responseText = data[0]?.generated_text || '';
    
    // Clean up the response
    responseText = responseText.replace(prompt, '').trim();
    
    return {
      success: true,
      response: responseText || generateEducationalResponse(message),
      fallback: false
    };
  } catch (error) {
    return { success: false };
  }
};

// generates educational responses based on message content analysis
const generateEducationalResponse = (message) => {
  const lowerMessage = message.toLowerCase();
  
  // handle common greetings with personalized responses
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return "Hello Muskan! I'm your AI programming mentor. I can help you with React, JavaScript, Node.js, Firebase, and many other programming topics. What would you like to learn today?";
  }
  
  if (lowerMessage.includes('how are you')) {
    return "I'm doing great and ready to help you learn! I'm here to assist with programming concepts, code examples, and answer your technical questions. What can I help you with?";
  }
  
  if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
    return "You're very welcome, Muskan! I'm glad I could help. Keep asking questions - that's the best way to learn programming. What else would you like to explore?";
  }
  
  // react framework explanations with specific hook details
  if (lowerMessage.includes('react')) {
    if (lowerMessage.includes('hook')) {
      return 'React Hooks are functions that let you use state and lifecycle features in functional components. Key hooks include: useState (manages component state), useEffect (handles side effects like API calls), useContext (accesses context), and useCallback (memoizes functions). Example: const [count, setCount] = useState(0);';
    }
    return 'React is a JavaScript library for building user interfaces. It uses a component-based architecture with JSX syntax. Key concepts: components, props, state, hooks, and virtual DOM for efficient rendering.';
  }
  
  // Node.js
  if (lowerMessage.includes('node')) {
    return 'Node.js is a JavaScript runtime built on Chrome\'s V8 engine that lets you run JavaScript on the server. It\'s event-driven and non-blocking, making it perfect for building APIs, real-time applications, and microservices. Popular frameworks include Express.js for web servers.';
  }
  
  // JavaScript
  if (lowerMessage.includes('javascript')) {
    return 'JavaScript is a versatile programming language for web development. Core concepts: variables (let, const, var), functions (regular and arrow), objects, arrays, promises for async operations, and ES6+ features like destructuring, spread operator, and modules.';
  }
  
  // Firebase
  if (lowerMessage.includes('firebase')) {
    return 'Firebase is Google\'s comprehensive platform for building web and mobile apps. Key services: Authentication (user login/signup), Firestore (NoSQL database), Hosting (web deployment), Cloud Functions (serverless backend), and Storage (file uploads). Perfect for rapid full-stack development!';
  }
  
  // CSS
  if (lowerMessage.includes('css')) {
    return 'CSS (Cascading Style Sheets) styles web pages. Modern CSS includes Flexbox for 1D layouts, Grid for 2D layouts, animations, transitions, and responsive design with media queries. Use CSS variables for maintainable code: --primary-color: #007bff;';
  }
  
  // HTML
  if (lowerMessage.includes('html')) {
    return 'HTML (HyperText Markup Language) structures web content using elements/tags. Semantic HTML improves accessibility: <header>, <nav>, <main>, <section>, <article>, <footer>. Always include proper meta tags and alt attributes for images.';
  }
  
  // Database topics
  if (lowerMessage.includes('nosql') || lowerMessage.includes('no sql')) {
    return 'NoSQL databases store data in flexible, non-tabular formats. Types include: Document (MongoDB, Firestore), Key-Value (Redis), Column-family (Cassandra), and Graph (Neo4j). Benefits: scalability, flexibility, and better performance for unstructured data. Great for modern web apps!';
  }
  
  if (lowerMessage.includes('sql') || lowerMessage.includes('database')) {
    return 'SQL databases use structured tables with relationships. Popular ones: MySQL, PostgreSQL, SQLite. Key concepts: tables, primary keys, foreign keys, joins, and ACID properties. SQL commands: SELECT, INSERT, UPDATE, DELETE. Great for structured data and complex relationships.';
  }
  
  if (lowerMessage.includes('mongodb')) {
    return 'MongoDB is a popular NoSQL document database. It stores data in JSON-like documents (BSON). Features: flexible schema, horizontal scaling, rich queries, and indexing. Perfect for modern web applications with changing data requirements.';
  }
  
  // APIs
  if (lowerMessage.includes('api')) {
    return 'APIs (Application Programming Interfaces) enable communication between applications. REST APIs use HTTP methods: GET (read), POST (create), PUT (update), DELETE (remove). Modern alternatives include GraphQL for flexible queries and WebSockets for real-time communication.';
  }
  
  // Personal responses
  if (lowerMessage.includes('muskan') || lowerMessage.includes('my name') || lowerMessage.includes('i am') || lowerMessage.includes('i m')) {
    return "Nice to meet you, Muskan! I'm excited to help you on your programming journey. Whether you're learning React, building with Firebase, or exploring JavaScript concepts, I'm here to provide clear explanations and practical examples. What would you like to explore first?";
  }
  
  // Programming concepts
  if (lowerMessage.includes('async') || lowerMessage.includes('await')) {
    return 'Async/await makes asynchronous JavaScript cleaner and easier to read. Use async before function declaration, await before promises. Example: async function fetchData() { const response = await fetch(url); const data = await response.json(); return data; }';
  }
  
  if (lowerMessage.includes('promise')) {
    return 'Promises handle asynchronous operations in JavaScript. They have three states: pending, fulfilled, or rejected. Use .then() for success, .catch() for errors, or async/await for cleaner syntax. Example: fetch(url).then(response => response.json()).then(data => console.log(data));';
  }
  
  if (lowerMessage.includes('express')) {
    return 'Express.js is a minimal Node.js web framework for building APIs and web servers. Key features: routing, middleware, templating engines. Example: app.get("/api/users", (req, res) => { res.json(users); }); Perfect for REST APIs and full-stack applications.';
  }
  
  if (lowerMessage.includes('git') || lowerMessage.includes('github')) {
    return 'Git is a version control system for tracking code changes. Key commands: git init, git add, git commit, git push, git pull. GitHub hosts Git repositories online. Essential for collaboration and code backup. Use branches for features: git checkout -b feature-name.';
  }
  
  // General learning
  if (lowerMessage.includes('learn') || lowerMessage.includes('study') || lowerMessage.includes('understand')) {
    return "That's great that you want to learn! I can help you with: React (components, hooks, state management), JavaScript (ES6+, async/await, DOM manipulation), Node.js (Express, APIs), Firebase (auth, database), databases (SQL, NoSQL), CSS (flexbox, grid), and much more. What specific topic interests you?";
  }
  
  // Check for specific technical terms
  if (lowerMessage.includes('what is') || lowerMessage.includes('explain') || lowerMessage.includes('tell me about')) {
    return 'I\'d be happy to explain that! I can help with: React & hooks, JavaScript & ES6+, Node.js & Express, databases (SQL/NoSQL), Firebase, CSS & layouts, APIs & REST, Git & GitHub, async programming, and much more. Could you be more specific about what you\'d like to learn?';
  }
  
  // default response when no specific topic is detected
  return 'I\'m here to help you learn programming! I can explain concepts like React hooks, JavaScript fundamentals, Node.js, Firebase, databases (SQL/NoSQL), CSS layouts, and more. What specific topic would you like to explore? Feel free to ask about code examples, best practices, or any programming questions!';
};

// final fallback when all external apis are unavailable
const generateSmartResponse = (message) => {
  return generateEducationalResponse(message);
};