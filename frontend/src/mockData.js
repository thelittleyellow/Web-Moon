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
    quote: 'I will exterminate any youkai, anytime, anywhere!',
    avatar: null,
    story: [
      {
        title: 'The Hakurei Shrine Maiden',
        content: 'As the current shrine maiden of the Hakurei Shrine, Reimu is tasked with maintaining the Great Hakurei Barrier that separates Gensokyo from the outside world. Despite her important duties, she often complains about the lack of donations and visitors to her shrine.'
      },
      {
        title: 'Incident Resolver',
        content: 'Whenever an incident occurs in Gensokyo, Reimu is usually the first to investigate and resolve it. Her direct and sometimes forceful approach has earned her respect from both humans and youkai alike, though she prefers to avoid unnecessary conflict when possible.'
      },
      {
        title: 'Daily Life',
        content: 'When not resolving incidents, Reimu spends her time at the shrine, drinking tea, and occasionally hosting tea parties. She has a laid-back personality but becomes serious when the situation demands it.'
      }
    ],
    abilities: [
      {
        name: 'Fantasy Seal',
        type: 'Spirit Attack',
        description: 'Reimu\'s signature spell card that releases countless spirit orbs in a circular pattern, overwhelming enemies with their sheer number and tracking abilities.'
      },
      {
        name: 'Yin-Yang Orb',
        type: 'Special Ability',
        description: 'Her mystical orbs that can attack independently and provide both offensive and defensive capabilities. They respond to her will and can block attacks automatically.'
      },
      {
        name: 'Fantasy Nature',
        type: 'Ultimate Technique',
        description: 'A powerful ability that allows Reimu to float away from reality itself, making her completely invulnerable to all attacks while the spell is active.'
      }
    ]
  },
  'marisa': {
    name: 'Marisa Kirisame',
    title: 'Ordinary Magician',
    element: 'Magic',
    elementColor: 'from-yellow-500 to-orange-500',
    colorGradient: 'from-yellow-400 to-orange-400',
    weapon: 'Mini-Hakkero',
    region: 'Gensokyo',
    affiliation: 'Forest of Magic',
    specialDish: 'Magic Mushroom Soup',
    constellation: 'Master Spark',
    birthday: 'Unknown',
    description: 'Marisa Kirisame is a human magician who lives in the Forest of Magic. She is known for her powerful laser-based magic attacks and her habit of "borrowing" things. Despite calling herself an "ordinary magician," her magical abilities are far from ordinary.',
    quote: 'I will steal the precious thing!',
    avatar: null,
    story: [
      {
        title: 'The Ordinary Magician',
        content: 'Marisa is a self-taught magician who learned her craft through extensive research and "borrowing" grimoires from various sources. She lives alone in her house deep in the Forest of Magic, surrounded by her collection of magical items and mushrooms.'
      },
      {
        title: 'Incident Investigator',
        content: 'Like Reimu, Marisa often involves herself in incident resolution, though her motivations are more driven by curiosity and the desire for treasure than duty. Her powerful magic makes her a formidable ally and opponent.'
      },
      {
        title: 'Collector and Researcher',
        content: 'Marisa has an insatiable curiosity for magic and magical items. She frequently visits the Scarlet Devil Mansion library and other locations to "borrow" books and artifacts for her research, much to the annoyance of their owners.'
      }
    ],
    abilities: [
      {
        name: 'Master Spark',
        type: 'Magic Attack',
        description: 'Marisa\'s signature spell card that fires a massive laser beam capable of destroying almost anything in its path. Powered by her Mini-Hakkero, it\'s one of the most recognizable attacks in Gensokyo.'
      },
      {
        name: 'Stardust Reverie',
        type: 'Special Ability',
        description: 'A spell that creates a shower of colorful star-shaped projectiles, combining beauty with destructive power. The stars can pierce through multiple enemies.'
      },
      {
        name: 'Blazing Star',
        type: 'Ultimate Technique',
        description: 'An enhanced version of Master Spark that creates multiple overlapping laser beams, devastating everything in a wide area. It requires significant magical power to cast.'
      }
    ]
  },
  'sanae': {
    name: 'Sanae Kochiya',
    title: 'Living Goddess',
    element: 'Wind & Miracles',
    elementColor: 'from-green-500 to-teal-500',
    colorGradient: 'from-green-400 to-teal-400',
    weapon: 'Gohei & Divine Powers',
    region: 'Gensokyo',
    affiliation: 'Moriya Shrine',
    specialDish: 'Miracle Mochi',
    constellation: 'Miracle Fruit',
    birthday: 'Unknown',
    description: 'Sanae Kochiya is a shrine maiden of the Moriya Shrine and a distant descendant of the goddess Suwako Moriya. She moved to Gensokyo from the outside world along with her shrine and the goddesses Kanako and Suwako. Unlike most humans, she has the power to perform miracles.',
    quote: 'I will show you a real miracle!',
    avatar: null,
    story: [
      {
        title: 'The Miracle Maiden',
        content: 'Sanae came to Gensokyo from the outside world, bringing the Moriya Shrine and the goddesses Kanako Yasaka and Suwako Moriya with her. As a descendant of Suwako, she possesses divine power that allows her to perform genuine miracles.'
      },
      {
        title: 'Modern Shrine Maiden',
        content: 'Unlike the traditional Reimu, Sanae came from the modern outside world and brings a more contemporary perspective to shrine maiden duties. She\'s enthusiastic, optimistic, and eager to help resolve incidents in Gensokyo.'
      },
      {
        title: 'Faithful Servant',
        content: 'Sanae is deeply devoted to Kanako and Suwako, working hard to gather faith for them by spreading their influence throughout Gensokyo. She takes her duties seriously while maintaining a cheerful and friendly demeanor.'
      }
    ],
    abilities: [
      {
        name: 'Sky Serpent',
        type: 'Wind Attack',
        description: 'Sanae summons powerful wind currents that take the form of serpentine dragons, striking enemies with divine force while providing excellent coverage.'
      },
      {
        name: 'Miracle Fruit',
        type: 'Special Ability',
        description: 'A divine miracle that creates blessed projectiles capable of both attacking enemies and providing protection. The fruits glow with holy light and home in on targets.'
      },
      {
        name: 'Divine Spirit Orbs',
        type: 'Ultimate Technique',
        description: 'Channels the power of the Moriya goddesses to create massive spirit orbs that rain down from above, dealing devastating damage over a wide area.'
      }
    ]
  },
  'sakuya': {
    name: 'Sakuya Izayoi',
    title: 'Maid of Time',
    element: 'Time & Space',
    elementColor: 'from-blue-500 to-indigo-500',
    colorGradient: 'from-blue-400 to-indigo-400',
    weapon: 'Silver Knives',
    region: 'Gensokyo',
    affiliation: 'Scarlet Devil Mansion',
    specialDish: 'Perfect and Elegant Cuisine',
    constellation: 'Luna Dial',
    birthday: 'Unknown',
    description: 'Sakuya Izayoi is the head maid of the Scarlet Devil Mansion and serves the vampire Remilia Scarlet. She possesses the ability to manipulate time and space, which she uses both in combat and for her daily maid duties. Her knife-throwing skills are legendary.',
    quote: 'Time is on my side.',
    avatar: null,
    story: [
      {
        title: 'The Perfect Maid',
        content: 'Sakuya serves as the chief maid of the Scarlet Devil Mansion, managing all household affairs with perfect precision. Her ability to manipulate time allows her to complete tasks with impossible speed and efficiency, making her the ideal servant.'
      },
      {
        title: 'Time Manipulation',
        content: 'Her power to stop and manipulate time makes her one of the most dangerous individuals in Gensokyo. She can freeze time, increase or decrease its flow, and even create spatial distortions, abilities she uses both in combat and daily life.'
      },
      {
        title: 'Loyal Guardian',
        content: 'Sakuya is absolutely devoted to her mistress Remilia Scarlet and would do anything to protect her and the mansion. Despite her elegant demeanor, she can be ruthless when defending those she serves.'
      }
    ],
    abilities: [
      {
        name: 'Eternal Meek',
        type: 'Time Attack',
        description: 'Sakuya stops time and throws countless silver knives at her opponents. When time resumes, all knives strike simultaneously, creating an unavoidable barrage.'
      },
      {
        name: 'Perfect Square',
        type: 'Special Ability',
        description: 'Creates a perfect geometric pattern of knives that home in on enemies from multiple angles. The knives are thrown with such precision that they never miss their mark.'
      },
      {
        name: 'Deflation World',
        type: 'Ultimate Technique',
        description: 'Completely stops time in a large area, allowing Sakuya to set up an elaborate knife attack. When time resumes, enemies are hit by hundreds of knives from all directions simultaneously.'
      }
    ]
  }
};

export const getCharacterData = (characterName) => {
  const name = characterName.toLowerCase();
  return charactersData[name] || null;
};
