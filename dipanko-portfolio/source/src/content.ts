export const owner = {
  name: 'Dipanko Misra',
  email: 'misradipanko@gmail.com',
  github: 'https://github.com/Alpha231001002001',
  linkedin: 'https://www.linkedin.com/in/dipanko-misra-a06257354',
  portfolio: 'https://alpha231001002001.github.io/JS-Projects/studio-house/',
}

export const projects = [
  {
    id: 'dune-circuit', title: 'Dune Circuit', type: 'Arcade driving game',
    description: 'A responsive driving game with smooth lane steering, procedural traffic, collectibles and persistent high scores.',
    stack: ['JavaScript', 'HTML5 Canvas', 'CSS'],
    demo: 'https://alpha231001002001.github.io/JS-Projects/dune-circuit/',
    source: 'https://github.com/Alpha231001002001/JS-Projects/tree/main/dune-circuit',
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
    demo: 'https://alpha231001002001.github.io/JS-Projects/interactive-3d-galaxy/',
    source: 'https://github.com/Alpha231001002001/Interactive-3D-galaxy-animation',
  },
] as const

export const scenes = [
  { id: 'home', label: 'Introduction' },
  ...projects.map(p => ({ id: p.id, label: p.title })),
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]
