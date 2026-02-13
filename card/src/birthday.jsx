import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Trophy, Heart, Star, Gift, Cake, PartyPopper, Music, ChevronRight, Award, Target, Zap } from 'lucide-react';

export default function AnishaMaamBirthdayExperience() {
    const [currentPage, setCurrentPage] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [confetti, setConfetti] = useState([]);
    const [balloons, setBalloons] = useState([]);
    const audioRef = useRef(null);

    const pages = 6;

    useEffect(() => {
        if (currentPage > 0 && !isPlaying) {
            playBirthdaySong();
        }
    }, [currentPage]);

    useEffect(() => {
        if (currentPage >= 1) {
            generateConfetti();
        }
    }, [currentPage]);

    useEffect(() => {
        if (currentPage === 2) {
            generateBalloons();
        }
    }, [currentPage]);

    const playBirthdaySong = () => {
        if (audioRef.current) {
            audioRef.current.play().catch(err => console.log('Audio play failed:', err));
            setIsPlaying(true);
        }
    };

    const generateConfetti = () => {
        const newConfetti = Array.from({ length: 80 }, (_, i) => ({
            id: i,
            left: Math.random() * 100,
            delay: Math.random() * 2,
            duration: 3 + Math.random() * 3,
            rotation: Math.random() * 360,
            color: ['#FFD700', '#FF69B4', '#00CED1', '#FF6347', '#9370DB', '#32CD32', '#FF1493'][Math.floor(Math.random() * 7)]
        }));
        setConfetti(newConfetti);
    };

    const generateBalloons = () => {
        const newBalloons = Array.from({ length: 15 }, (_, i) => ({
            id: i,
            left: 5 + (i * 6),
            delay: Math.random() * 2,
            duration: 4 + Math.random() * 3,
            color: ['#FF69B4', '#00CED1', '#FFD700', '#9370DB', '#32CD32'][i % 5]
        }));
        setBalloons(newBalloons);
    };

    const nextPage = () => {
        if (currentPage < pages - 1) {
            setCurrentPage(currentPage + 1);
        }
    };

    return (
        <div className="relative w-full h-screen overflow-hidden">
            {/* Hidden audio element for birthday song */}
            <audio ref={audioRef} loop>
                <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
            </audio>

            {/* Confetti */}
            {currentPage > 0 && confetti.map(c => (
                <div
                    key={c.id}
                    className="absolute w-3 h-3 pointer-events-none z-10"
                    style={{
                        left: `${c.left}%`,
                        backgroundColor: c.color,
                        animation: `fall ${c.duration}s linear infinite`,
                        animationDelay: `${c.delay}s`,
                        transform: `rotate(${c.rotation}deg)`
                    }}
                />
            ))}

            {/* Page 0: Envelope/Landing */}
            {currentPage === 0 && (
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center transition-opacity duration-1000">
                    {/* Floating stars background */}
                    <div className="absolute inset-0 overflow-hidden">
                        {[...Array(30)].map((_, i) => (
                            <Star
                                key={i}
                                className="absolute text-yellow-200 opacity-40"
                                style={{
                                    top: `${Math.random() * 100}%`,
                                    left: `${Math.random() * 100}%`,
                                    width: `${8 + Math.random() * 16}px`,
                                    height: `${8 + Math.random() * 16}px`,
                                    animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
                                    animationDelay: `${Math.random() * 2}s`
                                }}
                            />
                        ))}
                    </div>

                    <div
                        onClick={nextPage}
                        className="relative cursor-pointer transform transition-all duration-500 hover:scale-105 group z-20"
                    >
                        {/* Glowing effect */}
                        <div className="absolute -inset-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-3xl opacity-75 blur-2xl group-hover:opacity-100 transition-opacity animate-pulse -z-10"></div>

                        {/* Envelope */}
                        <div className="relative w-96 h-64 bg-gradient-to-br from-yellow-400 via-orange-400 to-red-500 rounded-2xl shadow-2xl overflow-hidden">
                            {/* Envelope flap */}
                            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-red-600 to-pink-600 clip-triangle"></div>

                            {/* Decorative seal */}
                            <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg z-10">
                                <Gift className="w-10 h-10 text-pink-600 animate-bounce" />
                            </div>

                            {/* Content */}
                            <div className="absolute bottom-6 left-0 right-0 text-center px-8">
                                <h2 className="text-white text-3xl font-bold mb-4" style={{ fontFamily: 'Pacifico, cursive' }}>
                                    Anisha Ma'am
                                </h2>
                                <p className="text-white text-base font-semibold bg-white/20 px-6 py-2 rounded-full backdrop-blur-sm inline-block">
                                    Tap to Open Your Surprise! 🎁
                                </p>
                            </div>

                            {/* Sparkle effects */}
                            <div className="absolute top-4 right-4">
                                <Sparkles className="w-8 h-8 text-yellow-200 animate-spin" style={{ animationDuration: '3s' }} />
                            </div>
                            <div className="absolute bottom-4 left-4">
                                <Sparkles className="w-6 h-6 text-yellow-200 animate-spin" style={{ animationDuration: '4s' }} />
                            </div>
                        </div>
                    </div>

                    {/* Instructions */}
                    <div className="absolute bottom-10 text-center">
                        <p className="text-white text-xl font-semibold animate-bounce">
                            Click to begin the celebration! 🎉
                        </p>
                    </div>
                </div>
            )}

            {/* Page 1: Birthday Cake Animation */}
            {currentPage === 1 && (
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600 flex flex-col items-center justify-center transition-opacity duration-1000">
                    <div className="text-center animate-fadeIn z-30">
                        <h1 className="text-7xl font-bold text-white mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
                            🎂 Happy Birthday! 🎂
                        </h1>
                        <h2 className="text-5xl font-bold text-yellow-300 mb-8 animate-bounce">
                            Anisha Ma'am
                        </h2>

                        {/* Cake Container with padding for upward growing layers */}
                        <div className="relative inline-block pt-64 mb-12">
                            {/* Cake layers */}
                            <div className="relative">
                                {/* Bottom layer */}
                                <div className="w-80 h-28 bg-gradient-to-r from-pink-600 to-red-500 rounded-2xl shadow-2xl relative">
                                    <div className="absolute top-0 left-0 right-0 h-4 bg-white/30 rounded-t-2xl"></div>
                                    {[...Array(8)].map((_, i) => (
                                        <div key={i} className="absolute bottom-2 w-8 h-8 bg-pink-400 rounded-full" style={{ left: `${10 + i * 10}%` }}></div>
                                    ))}
                                </div>

                                {/* Middle layer */}
                                <div className="w-64 h-28 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl shadow-2xl absolute -top-24 left-1/2 transform -translate-x-1/2">
                                    <div className="absolute top-0 left-0 right-0 h-4 bg-white/30 rounded-t-2xl"></div>
                                    {[...Array(6)].map((_, i) => (
                                        <div key={i} className="absolute bottom-2 w-8 h-8 bg-purple-400 rounded-full" style={{ left: `${15 + i * 15}%` }}></div>
                                    ))}
                                </div>

                                {/* Top layer */}
                                <div className="w-48 h-28 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-2xl absolute -top-48 left-1/2 transform -translate-x-1/2">
                                    <div className="absolute top-0 left-0 right-0 h-4 bg-white/30 rounded-t-2xl"></div>
                                    {[...Array(5)].map((_, i) => (
                                        <div key={i} className="absolute bottom-2 w-6 h-6 bg-indigo-400 rounded-full" style={{ left: `${20 + i * 15}%` }}></div>
                                    ))}
                                </div>

                                {/* Candles */}
                                <div className="absolute -top-56 left-1/2 transform -translate-x-1/2 flex gap-4">
                                    {[...Array(3)].map((_, i) => (
                                        <div key={i} className="relative">
                                            <div className="w-3 h-16 bg-gradient-to-b from-white to-gray-200 rounded-full"></div>
                                            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-6 h-6">
                                                <div className="w-full h-full bg-yellow-400 rounded-full animate-pulse"></div>
                                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3 h-8 bg-gradient-to-t from-yellow-500 via-orange-500 to-transparent animate-flicker"></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={nextPage}
                            className="mt-12 px-8 py-4 bg-white text-purple-600 rounded-full text-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2 mx-auto"
                        >
                            Make a Wish! <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            )}

            {/* Page 2: Balloons Page */}
            {currentPage === 2 && (
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center overflow-hidden">
                    {/* Floating balloons */}
                    {balloons.map(b => (
                        <div
                            key={b.id}
                            className="absolute bottom-0 pointer-events-none"
                            style={{
                                left: `${b.left}%`,
                                animation: `floatUpBirthday ${b.duration}s ease-in infinite`,
                                animationDelay: `${b.delay}s`
                            }}
                        >
                            <div
                                className="w-16 h-20 rounded-full shadow-lg"
                                style={{ backgroundColor: b.color }}
                            ></div>
                            <div className="w-0.5 h-24 bg-gray-600 mx-auto"></div>
                        </div>
                    ))}

                    <div className="text-center z-30 px-4">
                        <PartyPopper className="w-24 h-24 text-yellow-300 mx-auto mb-6 animate-bounce" />
                        <h1 className="text-6xl font-bold text-white mb-6">
                            Let's Celebrate!
                        </h1>
                        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 max-w-2xl mx-auto shadow-2xl">
                            <p className="text-2xl text-white leading-relaxed mb-6">
                                Today is all about celebrating an incredible coach who makes champions not just in sports, but in life! 🏆
                            </p>
                            <div className="flex justify-center gap-4 mb-6">
                                <Heart className="w-12 h-12 text-red-400 animate-pulse" />
                                <Trophy className="w-12 h-12 text-yellow-400 animate-bounce" />
                                <Star className="w-12 h-12 text-yellow-300" style={{ animation: 'spin 3s linear infinite' }} />
                            </div>
                        </div>
                        <button
                            onClick={nextPage}
                            className="mt-8 px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full text-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2 mx-auto"
                        >
                            Continue <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            )}

            {/* Page 3: Achievement Timeline */}
            {currentPage === 3 && (
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-red-500 to-pink-600 flex items-center justify-center overflow-y-auto">
                    <div className="max-w-4xl w-full px-8 py-12 z-30">
                        <h1 className="text-6xl font-bold text-white text-center mb-12">
                            Your Impact on Us! 💪
                        </h1>

                        <div className="space-y-8">
                            {/* Achievement cards */}
                            {[
                                { icon: Target, title: "Goal Crusher", text: "You taught us to aim high and never settle for less than our best!" },
                                { icon: Zap, title: "Energy Booster", text: "Your enthusiasm and passion are contagious - you make every practice exciting!" },
                                { icon: Award, title: "Character Builder", text: "Beyond skills, you've taught us discipline, teamwork, and perseverance!" },
                                { icon: Heart, title: "Inspiration", text: "You believe in us even when we don't believe in ourselves!" }
                            ].map((item, index) => (
                                <div
                                    key={index}
                                    className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 transform hover:scale-105 transition-all shadow-xl"
                                    style={{
                                        animation: `slideInRight 0.6s ease-out ${index * 0.2}s both`
                                    }}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="bg-white/20 p-4 rounded-xl">
                                            <item.icon className="w-12 h-12 text-yellow-300" />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                                            <p className="text-lg text-white/90">{item.text}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={nextPage}
                            className="mt-12 px-8 py-4 bg-white text-red-600 rounded-full text-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2 mx-auto"
                        >
                            More Surprises <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            )}

            {/* Page 4: Photo Gallery/Memories */}
            {currentPage === 4 && (
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 flex items-center justify-center overflow-y-auto">
                    <div className="max-w-6xl w-full px-8 py-12 z-30">
                        <h1 className="text-6xl font-bold text-white text-center mb-4">
                            Thank You For Everything! 🙏
                        </h1>
                        <p className="text-2xl text-yellow-300 text-center mb-12">
                            Here's to many more victories together!
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                            {/* Memory cards */}
                            {[
                                { emoji: "🏅", title: "Championships Won", desc: "Every medal carries your dedication" },
                                { emoji: "💪", title: "Records Broken", desc: "You pushed us beyond our limits" },
                                { emoji: "🌟", title: "Dreams Achieved", desc: "You made the impossible possible" },
                                { emoji: "🤝", title: "Team Spirit", desc: "You united us as one family" },
                                { emoji: "📚", title: "Life Lessons", desc: "Lessons that go beyond the field" },
                                { emoji: "🎯", title: "Future Goals", desc: "With you, we're ready for anything" }
                            ].map((item, index) => (
                                <div
                                    key={index}
                                    className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-2xl p-6 text-center transform hover:scale-105 transition-all shadow-xl border border-white/20"
                                    style={{
                                        animation: `zoomIn 0.5s ease-out ${index * 0.1}s both`
                                    }}
                                >
                                    <div className="text-6xl mb-4">{item.emoji}</div>
                                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                    <p className="text-white/80">{item.desc}</p>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={nextPage}
                            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full text-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2 mx-auto"
                        >
                            Final Message <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            )}

            {/* Page 5: Final Message */}
            {currentPage === 5 && (
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 flex items-center justify-center">
                    <div className="text-center max-w-4xl px-8 z-30">
                        <div className="mb-8">
                            <Sparkles className="w-20 h-20 text-white mx-auto animate-spin mb-4" style={{ animationDuration: '3s' }} />
                            <h1 className="text-7xl font-bold text-white mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                                Happy Birthday!
                            </h1>
                            <h2 className="text-5xl font-bold text-yellow-100 mb-8">
                                Anisha Ma'am 🎉
                            </h2>
                        </div>

                        <div className="bg-white/20 backdrop-blur-xl rounded-3xl p-12 shadow-2xl mb-8 border-4 border-white/30">
                            <p className="text-3xl text-white leading-relaxed mb-6 font-semibold">
                                May this year bring you:
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left text-xl text-white">
                                <div className="flex items-center gap-3">
                                    <Trophy className="w-8 h-8 text-yellow-200" />
                                    <span>More victories to celebrate</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Heart className="w-8 h-8 text-pink-300" />
                                    <span>Joy and happiness every day</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Star className="w-8 h-8 text-yellow-200" />
                                    <span>Success in all you do</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Sparkles className="w-8 h-8 text-purple-300" />
                                    <span>Dreams coming true</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-2xl">
                            <p className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-4">
                                You're Not Just a Coach...
                            </p>
                            <p className="text-2xl text-gray-700 mb-4">
                                You're a mentor, a friend, and an inspiration! 🌟
                            </p>
                            <p className="text-xl text-gray-600 italic">
                                Thank you for everything you do. Here's to an amazing year ahead! 🎂🎈
                            </p>
                        </div>

                        <div className="mt-12 flex justify-center gap-6">
                            <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-purple-600 rounded-full flex items-center justify-center text-4xl animate-bounce">
                                🎉
                            </div>
                            <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-600 rounded-full flex items-center justify-center text-4xl animate-bounce" style={{ animationDelay: '0.1s' }}>
                                🎂
                            </div>
                            <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full flex items-center justify-center text-4xl animate-bounce" style={{ animationDelay: '0.2s' }}>
                                🎈
                            </div>
                            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-teal-600 rounded-full flex items-center justify-center text-4xl animate-bounce" style={{ animationDelay: '0.3s' }}>
                                🎊
                            </div>
                        </div>

                        {isPlaying && (
                            <div className="mt-8 flex items-center justify-center gap-3 text-white text-xl">
                                <Music className="w-8 h-8 animate-pulse" />
                                <span>Birthday Song Playing...</span>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Page indicator */}
            {currentPage > 0 && (
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-50">
                    {[...Array(pages - 1)].map((_, i) => (
                        <div
                            key={i}
                            className={`w-3 h-3 rounded-full transition-all ${currentPage === i + 1 ? 'bg-white w-8' : 'bg-white/50'
                                }`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
