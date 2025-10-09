import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import { getCharacterData } from '../mock';

const CharacterProfile = () => {
  const { characterName } = useParams();
  const navigate = useNavigate();
  const [character, setCharacter] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    const data = getCharacterData(characterName);
    if (data) {
      setCharacter(data);
    }
  }, [characterName]);

  if (!character) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-indigo-950 to-purple-950">
        <p className="text-white text-xl">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-indigo-950 via-purple-950 to-pink-950">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-3 h-3 bg-pink-300 rounded-full opacity-60 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-2 h-2 bg-pink-200 rounded-full opacity-50 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-10 left-20 w-1 h-1 bg-white rounded-full animate-pulse"></div>
        <div className="absolute top-20 right-40 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      </div>

      <Navbar />

      <div className="relative z-10 px-4 py-24">
        <div className="max-w-7xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => navigate('/')}
            className="glassmorphism-card px-6 py-3 rounded-xl text-white font-medium hover:bg-white/15 transition-all duration-300 flex items-center gap-2 mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Side - Character Image */}
            <div className="lg:col-span-1">
              <div className="glassmorphism-card rounded-3xl p-8 sticky top-24">
                <div className="relative">
                  {/* Character Avatar */}
                  <div className={`w-full aspect-square rounded-2xl bg-gradient-to-br ${character.colorGradient} flex items-center justify-center mb-6 overflow-hidden`}>
                    {character.avatar ? (
                      <img src={character.avatar} alt={character.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-white text-8xl font-bold">{character.name[0]}</div>
                    )}
                  </div>

                  {/* Character Name & Title */}
                  <div className="text-center mb-6">
                    <h1 className="text-4xl font-bold text-white mb-2">{character.name}</h1>
                    <p className="text-xl text-transparent bg-gradient-to-r from-pink-300 to-purple-300 bg-clip-text font-light">
                      {character.title}
                    </p>
                  </div>

                  {/* Element Badge */}
                  <div className="flex justify-center gap-2 mb-6">
                    <div className={`px-6 py-2 rounded-full bg-gradient-to-r ${character.elementColor} text-white font-semibold text-sm`}>
                      {character.element}
                    </div>
                  </div>

                  {/* Star Rating */}
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Character Info */}
            <div className="lg:col-span-2">
              {/* Tabs */}
              <div className="glassmorphism-card rounded-2xl p-2 mb-6 flex gap-2">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-300 ${
                    activeTab === 'profile'
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  Profile
                </button>
                <button
                  onClick={() => setActiveTab('story')}
                  className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-300 ${
                    activeTab === 'story'
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  Story
                </button>
                <button
                  onClick={() => setActiveTab('abilities')}
                  className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-300 ${
                    activeTab === 'abilities'
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  Abilities
                </button>
              </div>

              {/* Content Based on Active Tab */}
              {activeTab === 'profile' && (
                <div className="space-y-6">
                  {/* Character Info Card */}
                  <div className="glassmorphism-card rounded-2xl p-8">
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                      <Sparkles className="w-6 h-6 text-yellow-400" />
                      Character Information
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-white/60 text-sm mb-1">Weapon</p>
                        <p className="text-white text-lg font-semibold">{character.weapon}</p>
                      </div>
                      <div>
                        <p className="text-white/60 text-sm mb-1">Region</p>
                        <p className="text-white text-lg font-semibold">{character.region}</p>
                      </div>
                      <div>
                        <p className="text-white/60 text-sm mb-1">Affiliation</p>
                        <p className="text-white text-lg font-semibold">{character.affiliation}</p>
                      </div>
                      <div>
                        <p className="text-white/60 text-sm mb-1">Constellation</p>
                        <p className="text-white text-lg font-semibold">{character.constellation}</p>
                      </div>
                      <div>
                        <p className="text-white/60 text-sm mb-1">Birthday</p>
                        <p className="text-white text-lg font-semibold">{character.birthday}</p>
                      </div>
                      <div>
                        <p className="text-white/60 text-sm mb-1">Special Dish</p>
                        <p className="text-white text-lg font-semibold">{character.specialDish}</p>
                      </div>
                    </div>
                  </div>

                  {/* Description Card */}
                  <div className="glassmorphism-card rounded-2xl p-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Description</h2>
                    <p className="text-white/80 leading-relaxed text-lg">{character.description}</p>
                  </div>

                  {/* Quote Card */}
                  <div className="glassmorphism-card rounded-2xl p-8 bg-gradient-to-br from-pink-500/10 to-purple-500/10">
                    <blockquote className="text-xl text-white italic text-center leading-relaxed">
                      "{character.quote}"
                    </blockquote>
                  </div>
                </div>
              )}

              {activeTab === 'story' && (
                <div className="glassmorphism-card rounded-2xl p-8">
                  <h2 className="text-2xl font-bold text-white mb-6">Character Story</h2>
                  <div className="space-y-6">
                    {character.story.map((chapter, index) => (
                      <div key={index} className="pb-6 border-b border-white/10 last:border-0">
                        <h3 className="text-xl font-bold text-white mb-3">{chapter.title}</h3>
                        <p className="text-white/80 leading-relaxed">{chapter.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'abilities' && (
                <div className="space-y-6">
                  {character.abilities.map((ability, index) => (
                    <div key={index} className="glassmorphism-card rounded-2xl p-8 hover:bg-white/10 transition-all duration-300">
                      <div className="flex items-start gap-4">
                        <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${character.elementColor} flex items-center justify-center flex-shrink-0`}>
                          <Sparkles className="w-8 h-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-white mb-2">{ability.name}</h3>
                          <p className="text-pink-300 text-sm font-semibold mb-3">{ability.type}</p>
                          <p className="text-white/80 leading-relaxed">{ability.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterProfile;