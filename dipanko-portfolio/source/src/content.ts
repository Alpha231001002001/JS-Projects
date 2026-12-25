export const owner = {
  name: 'Dipanko Misra',
  email: 'misradipanko@gmail.com',
  github: 'https://github.com/Alpha231001002001',
  linkedin: 'https://www.linkedin.com/in/dipanko-misra-a06257354',
  portfolio: 'https://alpha231001002001.github.io/JS-Projects/dipanko-portfolio/',
}

const pages = 'https://alpha231001002001.github.io/JS-Projects'
const repo = 'https://github.com/Alpha231001002001/JS-Projects'

export const projects = [
  {
    id: 'misra-showcase', title: 'Misra Showcase', type: 'Interactive 3D studio',
    description: 'An offline-first interactive studio featuring 13 3D objects, illuminated isometric scenes, a 24-floor office tower and a male and female anatomy atlas with selectable structures.',
    stack: ['JavaScript', 'HTML', 'CSS', 'Three.js', 'WebGL', 'SVG'],
    demo: 'https://alpha231001002001.github.io/misra-showcase/',
    source: 'https://github.com/Alpha231001002001/misra-showcase',
  },
  {
    id: 'panko-race', title: 'Panko Race', type: '3D arcade combat racer',
    description: 'A single-player 3D browser racer with aggressive AI rivals, five shuffled course layouts, selectable laps and distinct energy attacks for each bike.',
    stack: ['JavaScript', 'Three.js', 'WebGL', 'HTML', 'CSS'],
    demo: 'https://alpha231001002001.github.io/panko-race/',
    source: 'https://github.com/Alpha231001002001/panko-race',
  },
  {
    id: 'dipanko-storm-run', title: "Dipanko's Storm Run", type: '3D maritime game',
    description: 'A playable WebGL 2 fishing-boat game with procedural ocean swells, storm weather, a rotating lighthouse, two cameras and collision-based restarts.',
    stack: ['JavaScript', 'WebGL 2', 'GLSL', 'HTML', 'CSS'],
    demo: 'https://alpha231001002001.github.io/dipanko-storm-run/',
    source: 'https://github.com/Alpha231001002001/dipanko-storm-run',
  },
  {
    id: 'panko-roadways', title: 'Panko Roadways', type: 'Full-stack coach booking',
    description: 'A responsive intercity coach booking platform with an interactive coach showroom, route and date search, seat selection, fare calculation and printable demo tickets backed by a Node.js API.',
    stack: ['JavaScript', 'HTML5 Canvas', 'CSS', 'Node.js', 'REST API'],
    demo: 'https://panko-roadways.onrender.com',
    source: 'https://github.com/Alpha231001002001/panko-roadways-3d-booking',
  },
  {
    id: 'misra-performance-gym', title: 'Misra Performance Gym', type: 'Full-stack e-commerce',
    description: 'A responsive gym equipment storefront with a scroll-controlled 3D gym tour, product catalog, cart and checkout, order tracking, nutrition planning and membership inquiries.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'SQLite', 'PostgreSQL', 'Three.js'],
    demo: 'https://misra-performance-gym.onrender.com',
    source: 'https://github.com/Alpha231001002001/misra-performance-gym',
  },
  {
    id: 'dune-circuit', title: 'Dune Circuit', type: 'Arcade driving game',
    description: 'A responsive driving game with smooth lane steering, procedural traffic, collectibles and persistent high scores.',
    stack: ['JavaScript', 'HTML5 Canvas', 'CSS'],
    demo: pages + '/dune-circuit/', source: repo + '/tree/main/dune-circuit',
  },
  {
    id: 'text-creator', title: 'Text Creator', type: '3D particle experience',
    description: 'An interactive 3D visualization that transforms a rotating sphere into user-entered text using 12,000 animated particles.',
    stack: ['JavaScript', 'Three.js', 'GSAP'],
    demo: 'https://alpha231001002001.github.io/Text-Creator/',
    source: 'https://github.com/Alpha231001002001/Text-Creator',
  },
  {
    id: 'stack-game', title: '3D Stack Game', type: 'Physics-based game',
    description: 'A 3D stacking game with physical blocks, overlap detection, falling overhangs, score tracking and reset controls.',
    stack: ['JavaScript', 'Three.js', 'Cannon.js'],
    demo: 'https://alpha231001002001.github.io/stack-game/',
    source: 'https://github.com/Alpha231001002001/stack-game',
  },
  {
    id: 'simon-memory', title: 'Simon Memory Game', type: 'Browser memory game',
    description: 'A responsive memory game that generates color sequences, accepts keyboard and pad input, and advances after correct repeats.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    demo: 'https://alpha231001002001.github.io/simon-game/',
    source: 'https://github.com/Alpha231001002001/simon-game',
  },
  {
    id: '3d-galaxy', title: 'Interactive 3D Galaxy', type: 'Visual simulation',
    description: 'An animated galaxy visualization with an interactive control panel for exploring a field of stars in three dimensions.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    demo: pages + '/interactive-3d-galaxy/',
    source: 'https://github.com/Alpha231001002001/Interactive-3D-galaxy-animation',
  },
  {
    id: 'currency-converter', title: 'Currency Converter', type: 'Web utility',
    description: 'A currency conversion tool using an exchange-rate API, with amount validation and error handling.',
    stack: ['JavaScript', 'HTML', 'CSS', 'REST API'],
    demo: pages + '/currency-converter/h.html', source: repo + '/tree/main/currency-converter',
  },
  {
    id: 'solar-explorer', title: 'Solar Explorer', type: 'Space visualization',
    description: 'A solar-system visualization with planetary information and styled orbits.',
    stack: ['HTML', 'CSS'],
    demo: pages + '/solar-explorer/', source: 'https://github.com/Alpha231001002001/solar-system-',
  },
  {
    id: 'glowing-planet', title: 'Glowing Planet', type: 'CSS animation',
    description: 'A glowing planetary animation built with layered visual effects.',
    stack: ['HTML', 'CSS'],
    demo: pages + '/glowing-planet/', source: 'https://github.com/Alpha231001002001/Glowing-planet-Stimulation',
  },
  {
    id: 'dragon-cursor', title: 'Dragon Cursor', type: 'Interactive effect',
    description: 'An animated SVG cursor effect that follows pointer movement.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    demo: pages + '/dragon-cursor/', source: 'https://github.com/Alpha231001002001/dragon-cursor',
  },
  {
    id: 'rock-paper-scissors', title: 'Rock Paper Scissors', type: 'Browser game',
    description: 'A browser game against the computer with score tracking.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    demo: pages + '/rock-paper-scissors/r.html', source: repo + '/tree/main/rock-paper-scissors',
  },
  {
    id: 'tic-tac-toe', title: 'Tic Tac Toe', type: 'Browser game',
    description: 'A two-player game with win and draw detection.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    demo: pages + '/tic-tac-toe/t.html', source: repo + '/tree/main/tic-tac-toe',
  },
  {
    id: 'studio-house', title: 'Studio House', type: 'Previous portfolio',
    description: 'An earlier portfolio with a rotatable 3D studio house and room navigation, inspired by Maxime Guillon’s KameHousePortfolio.',
    stack: ['JavaScript', 'HTML', 'CSS', '3D graphics'],
    demo: pages + '/studio-house/', source: repo + '/tree/main/studio-house',
  },
]

export const featured = projects.slice(0, 10)

export const scenes = [
  { id: 'home', label: 'Introduction' },
  ...featured.map(p => ({ id: p.id, label: p.title })),
  { id: 'all-projects', label: 'All projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const skillGroups = [
  { title: 'Languages', items: ['Java (advanced)', 'JavaScript (ES6+)', 'C (intermediate)', 'Python (intermediate)'] },
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'Responsive design', 'React', 'JSX', 'Hooks', 'Redux Toolkit', 'Material UI', 'Bootstrap', 'Tailwind CSS'] },
  { title: 'Backend & APIs', items: ['Node.js', 'Express.js', 'REST APIs', 'EJS', 'MVC', 'Routing', 'Middleware', 'Fetch', 'Axios', 'Async/await', 'Validation'] },
  { title: 'Databases', items: ['SQL', 'MongoDB', 'CRUD', 'Schemas & relationships'] },
  { title: '3D & animation', items: ['Three.js', 'Cannon.js', 'GSAP', 'HTML5 Canvas', 'SVG'] },
  { title: 'Java & data structures', items: ['OOP', 'Collections', 'Complexity analysis', 'Arrays', 'Sorting', 'Linked lists', 'Stacks & queues', 'Trees', 'Heaps', 'Hash maps', 'Tries', 'Graphs', 'Recursion', 'Backtracking', 'Divide and conquer', 'Dynamic programming', 'Greedy algorithms', 'Segment trees'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Render', 'Cloudinary', 'Mapbox', 'npm'] },
  { title: 'Project-based exposure', items: ['Docker', 'Kubernetes', 'CI/CD', 'AWS deployment', 'Socket.io', 'WebRTC'] },
]
