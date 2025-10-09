// Mock authentication functions

export const mockSignUp = async (email, password) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Basic validation
  if (!email || !password) {
    throw new Error('Email and password are required');
  }
  
  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters');
  }
  
  // Mock successful sign up
  const user = {
    id: Math.random().toString(36).substr(2, 9),
    email: email,
    createdAt: new Date().toISOString()
  };
  
  // Store in localStorage (mock database)
  const users = JSON.parse(localStorage.getItem('mockUsers') || '[]');
  
  // Check if user already exists
  if (users.some(u => u.email === email)) {
    throw new Error('User with this email already exists');
  }
  
  users.push(user);
  localStorage.setItem('mockUsers', JSON.stringify(users));
  localStorage.setItem('currentUser', JSON.stringify(user));
  
  return {
    success: true,
    user: user
  };
};

export const mockGoogleSignUp = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const user = {
    id: Math.random().toString(36).substr(2, 9),
    email: 'user@gmail.com',
    provider: 'google',
    createdAt: new Date().toISOString()
  };
  
  localStorage.setItem('currentUser', JSON.stringify(user));
  
  return {
    success: true,
    user: user
  };
};

export const mockFacebookSignUp = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const user = {
    id: Math.random().toString(36).substr(2, 9),
    email: 'user@facebook.com',
    provider: 'facebook',
    createdAt: new Date().toISOString()
  };
  
  localStorage.setItem('currentUser', JSON.stringify(user));
  
  return {
    success: true,
    user: user
  };
};

export const mockLogin = async (email, password) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Basic validation
  if (!email || !password) {
    throw new Error('Email and password are required');
  }
  
  // Check if user exists
  const users = JSON.parse(localStorage.getItem('mockUsers') || '[]');
  const user = users.find(u => u.email === email);
  
  if (!user) {
    throw new Error('User not found. Please sign up first.');
  }
  
  // Mock successful login (in real app, would verify password)
  localStorage.setItem('currentUser', JSON.stringify(user));
  
  return {
    success: true,
    user: user
  };
};

export const mockLogout = () => {
  localStorage.removeItem('currentUser');
  return { success: true };
};

export const getCurrentUser = () => {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
};

// Character Data
const charactersData = {
  'reimu': {
    name: 'Reimu Hakurei',
    title: 'Shrine Maiden of Paradise',
    element: 'Spirit',
    elementColor: 'from-red-500 to-pink-500',
    colorGradient: 'from-red-400 to-pink-400',
    weapon: 'Gohei & Ofuda',
    region: 'Gensokyo',
    affiliation: 'Hakurei Shrine',
    specialDish: 'Shrine Offerings',
    constellation: 'Yin-Yang Orb',
    birthday: 'Unknown',
    description: 'Reimu Hakurei is the shrine maiden of the Hakurei Shrine and the main protagonist of the Touhou Project series. She is responsible for maintaining the balance between humans and youkai in Gensokyo. Known for her incredible spiritual power and flying abilities, she resolves incidents with her signature spell cards.',
    quote: 'I\\'ll exterminate any youkai, anytime, anywhere!',
    avatar: null,\n    story: [\n      {\n        title: 'The Hakurei Shrine Maiden',\n        content: 'As the current shrine maiden of the Hakurei Shrine, Reimu is tasked with maintaining the Great Hakurei Barrier that separates Gensokyo from the outside world. Despite her important duties, she often complains about the lack of donations and visitors to her shrine.'\n      },\n      {\n        title: 'Incident Resolver',\n        content: 'Whenever an incident occurs in Gensokyo, Reimu is usually the first to investigate and resolve it. Her direct and sometimes forceful approach has earned her respect from both humans and youkai alike, though she prefers to avoid unnecessary conflict when possible.'\n      },\n      {\n        title: 'Daily Life',\n        content: 'When not resolving incidents, Reimu spends her time at the shrine, drinking tea, and occasionally hosting tea parties. She has a laid-back personality but becomes serious when the situation demands it.'\n      }\n    ],\n    abilities: [\n      {\n        name: 'Fantasy Seal',\n        type: 'Spirit Attack',\n        description: 'Reimu\\'s signature spell card that releases countless spirit orbs in a circular pattern, overwhelming enemies with their sheer number and tracking abilities.'\n      },\n      {\n        name: 'Yin-Yang Orb',\n        type: 'Special Ability',\n        description: 'Her mystical orbs that can attack independently and provide both offensive and defensive capabilities. They respond to her will and can block attacks automatically.'\n      },\n      {\n        name: 'Fantasy Nature',\n        type: 'Ultimate Technique',\n        description: 'A powerful ability that allows Reimu to float away from reality itself, making her completely invulnerable to all attacks while the spell is active.'\n      }\n    ]\n  },\n  'marisa': {\n    name: 'Marisa Kirisame',\n    title: 'Ordinary Magician',\n    element: 'Magic',\n    elementColor: 'from-yellow-500 to-orange-500',\n    colorGradient: 'from-yellow-400 to-orange-400',\n    weapon: 'Mini-Hakkero',\n    region: 'Gensokyo',\n    affiliation: 'Forest of Magic',\n    specialDish: 'Magic Mushroom Soup',\n    constellation: 'Master Spark',\n    birthday: 'Unknown',\n    description: 'Marisa Kirisame is a human magician who lives in the Forest of Magic. She is known for her powerful laser-based magic attacks and her habit of \"borrowing\" things. Despite calling herself an \"ordinary magician,\" her magical abilities are far from ordinary.',\n    quote: 'I\\'ll steal the precious thing!',\n    avatar: null,\n    story: [\n      {\n        title: 'The Ordinary Magician',\n        content: 'Marisa is a self-taught magician who learned her craft through extensive research and \"borrowing\" grimoires from various sources. She lives alone in her house deep in the Forest of Magic, surrounded by her collection of magical items and mushrooms.'\n      },\n      {\n        title: 'Incident Investigator',\n        content: 'Like Reimu, Marisa often involves herself in incident resolution, though her motivations are more driven by curiosity and the desire for treasure than duty. Her powerful magic makes her a formidable ally and opponent.'\n      },\n      {\n        title: 'Collector and Researcher',\n        content: 'Marisa has an insatiable curiosity for magic and magical items. She frequently visits the Scarlet Devil Mansion library and other locations to \"borrow\" books and artifacts for her research, much to the annoyance of their owners.'\n      }\n    ],\n    abilities: [\n      {\n        name: 'Master Spark',\n        type: 'Magic Attack',\n        description: 'Marisa\\'s signature spell card that fires a massive laser beam capable of destroying almost anything in its path. Powered by her Mini-Hakkero, it\\'s one of the most recognizable attacks in Gensokyo.'\n      },\n      {\n        name: 'Stardust Reverie',\n        type: 'Special Ability',\n        description: 'A spell that creates a shower of colorful star-shaped projectiles, combining beauty with destructive power. The stars can pierce through multiple enemies.'\n      },\n      {\n        name: 'Blazing Star',\n        type: 'Ultimate Technique',\n        description: 'An enhanced version of Master Spark that creates multiple overlapping laser beams, devastating everything in a wide area. It requires significant magical power to cast.'\n      }\n    ]\n  },\n  'sanae': {\n    name: 'Sanae Kochiya',\n    title: 'Living Goddess',\n    element: 'Wind & Miracles',\n    elementColor: 'from-green-500 to-teal-500',\n    colorGradient: 'from-green-400 to-teal-400',\n    weapon: 'Gohei & Divine Powers',\n    region: 'Gensokyo',\n    affiliation: 'Moriya Shrine',\n    specialDish: 'Miracle Mochi',\n    constellation: 'Miracle Fruit',\n    birthday: 'Unknown',\n    description: 'Sanae Kochiya is a shrine maiden of the Moriya Shrine and a distant descendant of the goddess Suwako Moriya. She moved to Gensokyo from the outside world along with her shrine and the goddesses Kanako and Suwako. Unlike most humans, she has the power to perform miracles.',\n    quote: 'I\\'ll show you a real miracle!',\n    avatar: null,\n    story: [\n      {\n        title: 'The Miracle Maiden',\n        content: 'Sanae came to Gensokyo from the outside world, bringing the Moriya Shrine and the goddesses Kanako Yasaka and Suwako Moriya with her. As a descendant of Suwako, she possesses divine power that allows her to perform genuine miracles.'\n      },\n      {\n        title: 'Modern Shrine Maiden',\n        content: 'Unlike the traditional Reimu, Sanae came from the modern outside world and brings a more contemporary perspective to shrine maiden duties. She\\'s enthusiastic, optimistic, and eager to help resolve incidents in Gensokyo.'\n      },\n      {\n        title: 'Faithful Servant',\n        content: 'Sanae is deeply devoted to Kanako and Suwako, working hard to gather faith for them by spreading their influence throughout Gensokyo. She takes her duties seriously while maintaining a cheerful and friendly demeanor.'\n      }\n    ],\n    abilities: [\n      {\n        name: 'Sky Serpent',\n        type: 'Wind Attack',\n        description: 'Sanae summons powerful wind currents that take the form of serpentine dragons, striking enemies with divine force while providing excellent coverage.'\n      },\n      {\n        name: 'Miracle Fruit',\n        type: 'Special Ability',\n        description: 'A divine miracle that creates blessed projectiles capable of both attacking enemies and providing protection. The fruits glow with holy light and home in on targets.'\n      },\n      {\n        name: 'Divine Spirit Orbs',\n        type: 'Ultimate Technique',\n        description: 'Channels the power of the Moriya goddesses to create massive spirit orbs that rain down from above, dealing devastating damage over a wide area.'\n      }\n    ]\n  },\n  'sakuya': {\n    name: 'Sakuya Izayoi',\n    title: 'Maid of Time',\n    element: 'Time & Space',\n    elementColor: 'from-blue-500 to-indigo-500',\n    colorGradient: 'from-blue-400 to-indigo-400',\n    weapon: 'Silver Knives',\n    region: 'Gensokyo',\n    affiliation: 'Scarlet Devil Mansion',\n    specialDish: 'Perfect and Elegant Cuisine',\n    constellation: 'Luna Dial',\n    birthday: 'Unknown',\n    description: 'Sakuya Izayoi is the head maid of the Scarlet Devil Mansion and serves the vampire Remilia Scarlet. She possesses the ability to manipulate time and space, which she uses both in combat and for her daily maid duties. Her knife-throwing skills are legendary.',\n    quote: 'Time is on my side.',\n    avatar: null,\n    story: [\n      {\n        title: 'The Perfect Maid',\n        content: 'Sakuya serves as the chief maid of the Scarlet Devil Mansion, managing all household affairs with perfect precision. Her ability to manipulate time allows her to complete tasks with impossible speed and efficiency, making her the ideal servant.'\n      },\n      {\n        title: 'Time Manipulation',\n        content: 'Her power to stop and manipulate time makes her one of the most dangerous individuals in Gensokyo. She can freeze time, increase or decrease its flow, and even create spatial distortions, abilities she uses both in combat and daily life.'\n      },\n      {\n        title: 'Loyal Guardian',\n        content: 'Sakuya is absolutely devoted to her mistress Remilia Scarlet and would do anything to protect her and the mansion. Despite her elegant demeanor, she can be ruthless when defending those she serves.'\n      }\n    ],\n    abilities: [\n      {\n        name: 'Eternal Meek',\n        type: 'Time Attack',\n        description: 'Sakuya stops time and throws countless silver knives at her opponents. When time resumes, all knives strike simultaneously, creating an unavoidable barrage.'\n      },\n      {\n        name: 'Perfect Square',\n        type: 'Special Ability',\n        description: 'Creates a perfect geometric pattern of knives that home in on enemies from multiple angles. The knives are thrown with such precision that they never miss their mark.'\n      },\n      {\n        name: 'Deflation World',\n        type: 'Ultimate Technique',\n        description: 'Completely stops time in a large area, allowing Sakuya to set up an elaborate knife attack. When time resumes, enemies are hit by hundreds of knives from all directions simultaneously.'\n      }\n    ]\n  }\n};\n\nexport const getCharacterData = (characterName) => {\n  const name = characterName.toLowerCase();\n  return charactersData[name] || null;\n};