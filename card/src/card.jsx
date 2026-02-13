import React, { useState, useEffect, useRef } from 'react';
import { Heart, Sparkles, Trophy, Star, Gift, Music, Volume2, VolumeX, Lock, Unlock, Target, Zap, Award, Crown, Flame } from 'lucide-react';

export default function CoachAnishaBirthdayExperience() {
    const [currentPage, setCurrentPage] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [floatingHearts, setFloatingHearts] = useState([]);
    const [clickedHearts, setClickedHearts] = useState(0);
    const [unlockedPages, setUnlockedPages] = useState([0]);
    const [candlesBlown, setCandlesBlown] = useState([]);
    const [balloonsPop, setBalloonsPop] = useState([]);
    const [selectedMemories, setSelectedMemories] = useState([]);
    const [wishes, setWishes] = useState([]);
    const [showFireworks, setShowFireworks] = useState(false);
    const audioRef = useRef(null);

    const totalPages = 8;

    useEffect(() => {
        const interval = setInterval(() => {
            addFloatingHeart();
        }, 800);
        return () => clearInterval(interval);
    }, [currentPage]);

    useEffect(() => {
        if (currentPage > 0 && !isPlaying) {
            playBirthdaySong();
        }
    }, [currentPage]);

    const addFloatingHeart = () => {
        const newHeart = {
            id: Date.now() + Math.random(),
            left: Math.random() * 95,
            size: 20 + Math.random() * 30,
            duration: 4 + Math.random() * 3,
            delay: Math.random() * 2
        };
        setFloatingHearts(prev => [...prev.slice(-20), newHeart]);
    };

    const playBirthdaySong = () => {
        if (audioRef.current) {
            audioRef.current.play().catch(err => console.log('Audio play failed:', err));
            setIsPlaying(true);
        }
    };

    const toggleMute = () => {
        if (audioRef.current) {
            audioRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    const collectHeart = (heartId) => {
        setFloatingHearts(prev => prev.filter(h => h.id !== heartId));
        setClickedHearts(prev => prev + 1);

        if (clickedHearts + 1 >= 10 && !unlockedPages.includes(1)) {
            setUnlockedPages(prev => [...prev, 1]);
        }
    };

    const blowCandle = (index) => {
        if (!candlesBlown.includes(index)) {
            setCandlesBlown(prev => [...prev, index]);
            if (candlesBlown.length + 1 >= 5 && !unlockedPages.includes(2)) {
                setUnlockedPages(prev => [...prev, 2]);
            }
        }
    };

    const popBalloon = (index) => {
        if (!balloonsPop.includes(index)) {
            setBalloonsPop(prev => [...prev, index]);
            if (balloonsPop.length + 1 >= 8 && !unlockedPages.includes(3)) {
                setUnlockedPages(prev => [...prev, 3]);
            }
        }
    };

    const selectMemory = (index) => {
        if (selectedMemories.includes(index)) {
            setSelectedMemories(prev => prev.filter(i => i !== index));
        } else {
            setSelectedMemories(prev => [...prev, index]);
            if (selectedMemories.length + 1 >= 6 && !unlockedPages.includes(4)) {
                setUnlockedPages(prev => [...prev, 4]);
            }
        }
    };

    const addWish = (wish) => {
        setWishes(prev => [...prev, wish]);
        if (wishes.length + 1 >= 3 && !unlockedPages.includes(5)) {
            setUnlockedPages(prev => [...prev, 5]);
        }
    };

    const nextPage = () => {
        if (currentPage < totalPages - 1) {
            if (currentPage === 0 || unlockedPages.includes(currentPage + 1)) {
                setCurrentPage(currentPage + 1);
                if (currentPage + 1 === totalPages - 1) {
                    setShowFireworks(true);
                }
            }
        }
    };

    const goToPage = (page) => {
        if (unlockedPages.includes(page)) {
            setCurrentPage(page);
        }
    };

    return (
        <div className="relative w-full h-screen overflow-hidden bg-black">
            {/* Audio */}
            <audio ref={audioRef} loop>
                <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
            </audio>

            {/* Mute Button */}
            {currentPage > 0 && (
                <button
                    onClick={toggleMute}
                    className="fixed top-6 right-6 z-50 bg-white/20 backdrop-blur-lg p-4 rounded-full hover:bg-white/30 transition-all"
                >
                    {isMuted ? <VolumeX className="w-6 h-6 text-white" /> : <Volume2 className="w-6 h-6 text-white" />}
                </button>
            )}

            {/* Floating Hearts (Interactive) */}
            {currentPage > 0 && floatingHearts.map(heart => (
                <div
                    key={heart.id}
                    onClick={() => collectHeart(heart.id)}
                    className="absolute bottom-0 cursor-pointer hover:scale-125 transition-transform z-30"
                    style={{
                        left: `${heart.left}%`,
                        animation: `floatUp ${heart.duration}s ease-in forwards`,
                        animationDelay: `${heart.delay}s`
                    }}
                >
                    <Heart
                        className="text-pink-500 fill-pink-500 drop-shadow-lg"
                        style={{ width: `${heart.size}px`, height: `${heart.size}px` }}
                    />
                </div>
            ))}

            {/* Page 0: Romantic Envelope Opening */}
            {currentPage === 0 && (
                <div className="absolute inset-0 bg-gradient-to-br from-rose-900 via-pink-900 to-purple-900 flex items-center justify-center">
                    {/* Animated hearts background */}
                    <div className="absolute inset-0 overflow-hidden opacity-20">
                        {[...Array(50)].map((_, i) => (
                            <Heart
                                key={i}
                                className="absolute text-pink-300 fill-pink-300 animate-pulse"
                                style={{
                                    top: `${Math.random() * 100}%`,
                                    left: `${Math.random() * 100}%`,
                                    width: `${10 + Math.random() * 30}px`,
                                    height: `${10 + Math.random() * 30}px`,
                                    animationDelay: `${Math.random() * 3}s`,
                                    animationDuration: `${2 + Math.random() * 2}s`
                                }}
                            />
                        ))}
                    </div>

                    <div className="text-center z-10">
                        <div className="mb-12">
                            <h1 className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-rose-200 to-purple-200 mb-4 animate-pulse" style={{ fontFamily: 'Pacifico, cursive' }}>
                                Dear Coach Anisha
                            </h1>
                            <p className="text-3xl text-pink-200">You have a special message...</p>
                        </div>

                        {/* Interactive Envelope */}
                        <div
                            onClick={nextPage}
                            className="relative cursor-pointer transform transition-all duration-500 hover:scale-110 group mx-auto w-96"
                        >
                            {/* Glow effect */}
                            <div className="absolute -inset-8 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 rounded-full opacity-50 blur-3xl group-hover:opacity-75 transition-opacity animate-pulse"></div>

                            {/* Envelope */}
                            <div className="relative bg-gradient-to-br from-rose-400 via-pink-400 to-purple-400 w-96 h-64 rounded-3xl shadow-2xl overflow-hidden border-4 border-white/30">
                                {/* Decorative hearts on envelope */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="relative">
                                        {[...Array(5)].map((_, i) => (
                                            <Heart
                                                key={i}
                                                className="absolute text-white fill-white animate-bounce"
                                                style={{
                                                    width: '30px',
                                                    height: '30px',
                                                    top: `${Math.sin(i * 1.26) * 40}px`,
                                                    left: `${Math.cos(i * 1.26) * 40}px`,
                                                    animationDelay: `${i * 0.2}s`
                                                }}
                                            />
                                        ))}
                                    </div>
                                </div>

                                {/* Lock icon */}
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-lg p-6 rounded-full">
                                    <Unlock className="w-16 h-16 text-white animate-bounce" />
                                </div>

                                {/* Sparkles */}
                                <Sparkles className="absolute top-4 right-4 w-10 h-10 text-yellow-200 animate-spin" style={{ animationDuration: '3s' }} />
                                <Sparkles className="absolute bottom-4 left-4 w-8 h-8 text-yellow-200 animate-spin" style={{ animationDuration: '4s' }} />
                            </div>

                            <p className="mt-8 text-2xl text-white font-semibold animate-bounce">
                                💌 Click to Open & Begin Your Journey 💌
                            </p>
                        </div>

                        {/* Hearts collected counter */}
                        <div className="mt-12 text-pink-200 text-xl">
                            Tap floating hearts to collect them! 💕
                        </div>
                    </div>
                </div>
            )}

            {/* Page 1: Heart Collection Game */}
            {currentPage === 1 && (
                <div className="absolute inset-0 bg-gradient-to-br from-pink-600 via-rose-500 to-red-600 flex flex-col items-center justify-center">
                    <div className="text-center mb-8 z-20">
                        <h1 className="text-6xl font-bold text-white mb-4">Collect Hearts! 💕</h1>
                        <p className="text-2xl text-pink-100 mb-4">Click on the floating hearts to show your love!</p>
                        <div className="bg-white/20 backdrop-blur-lg rounded-full px-8 py-4 inline-block">
                            <span className="text-4xl font-bold text-white">{clickedHearts} / 10 Hearts</span>
                        </div>
                    </div>

                    {/* Heart Achievement Display */}
                    <div className="grid grid-cols-5 gap-4 mb-8 z-20">
                        {[...Array(10)].map((_, i) => (
                            <div
                                key={i}
                                className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${i < clickedHearts ? 'bg-white scale-110' : 'bg-white/20'
                                    }`}
                            >
                                <Heart className={`w-8 h-8 ${i < clickedHearts ? 'text-red-500 fill-red-500' : 'text-white'}`} />
                            </div>
                        ))}
                    </div>

                    {clickedHearts >= 10 && (
                        <div className="animate-bounce">
                            <button
                                onClick={nextPage}
                                className="px-12 py-6 bg-white text-red-600 rounded-full text-2xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all"
                            >
                                Continue to Next Page! 🎉
                            </button>
                        </div>
                    )}

                    {clickedHearts < 10 && (
                        <div className="text-white text-xl bg-white/20 backdrop-blur-lg px-6 py-3 rounded-full">
                            Unlock next page by collecting {10 - clickedHearts} more hearts! 🔒
                        </div>
                    )}
                </div>
            )}

            {/* Page 2: Birthday Cake - Blow the Candles */}
            {currentPage === 2 && (
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 flex flex-col items-center justify-center">
                    <div className="text-center mb-12">
                        <h1 className="text-6xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                            🎂 Make a Wish! 🎂
                        </h1>
                        <p className="text-2xl text-white mb-4">Click on each candle to blow it out!</p>
                        <div className="bg-white/20 backdrop-blur-lg rounded-full px-8 py-4 inline-block">
                            <span className="text-3xl font-bold text-white">{candlesBlown.length} / 5 Candles Blown</span>
                        </div>
                    </div>

                    {/* Cake with Interactive Candles */}
                    <div className="relative mb-12">
                        {/* Cake layers */}
                        <div className="relative">
                            <div className="w-96 h-32 bg-gradient-to-r from-pink-600 via-rose-500 to-red-500 rounded-3xl shadow-2xl relative">
                                <div className="absolute top-0 left-0 right-0 h-6 bg-white/30 rounded-t-3xl"></div>
                                {[...Array(10)].map((_, i) => (
                                    <div key={i} className="absolute bottom-3 w-10 h-10 bg-pink-400 rounded-full border-4 border-white/50" style={{ left: `${8 + i * 9}%` }}></div>
                                ))}
                            </div>

                            <div className="w-80 h-32 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-500 rounded-3xl shadow-2xl absolute -top-28 left-1/2 transform -translate-x-1/2">
                                <div className="absolute top-0 left-0 right-0 h-6 bg-white/30 rounded-t-3xl"></div>
                                {[...Array(8)].map((_, i) => (
                                    <div key={i} className="absolute bottom-3 w-10 h-10 bg-purple-400 rounded-full border-4 border-white/50" style={{ left: `${12 + i * 11}%` }}></div>
                                ))}
                            </div>

                            <div className="w-64 h-32 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 rounded-3xl shadow-2xl absolute -top-56 left-1/2 transform -translate-x-1/2">
                                <div className="absolute top-0 left-0 right-0 h-6 bg-white/30 rounded-t-3xl"></div>
                                {[...Array(6)].map((_, i) => (
                                    <div key={i} className="absolute bottom-3 w-8 h-8 bg-indigo-400 rounded-full border-4 border-white/50" style={{ left: `${15 + i * 14}%` }}></div>
                                ))}
                            </div>

                            {/* Interactive Candles */}
                            <div className="absolute -top-72 left-1/2 transform -translate-x-1/2 flex gap-6">
                                {[...Array(5)].map((_, i) => (
                                    <div
                                        key={i}
                                        onClick={() => blowCandle(i)}
                                        className="relative cursor-pointer transform hover:scale-110 transition-all"
                                    >
                                        <div className="w-4 h-20 bg-gradient-to-b from-white via-gray-100 to-pink-200 rounded-full shadow-lg"></div>
                                        {!candlesBlown.includes(i) && (
                                            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                                                <div className="w-8 h-8 bg-yellow-400 rounded-full animate-pulse shadow-lg shadow-yellow-500/50"></div>
                                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-4 h-12 bg-gradient-to-t from-yellow-500 via-orange-500 to-transparent"
                                                    style={{ animation: 'flicker 0.3s infinite' }}></div>
                                            </div>
                                        )}
                                        {candlesBlown.includes(i) && (
                                            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-2xl">💨</div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {candlesBlown.length >= 5 && (
                        <div className="animate-bounce mt-32">
                            <button
                                onClick={nextPage}
                                className="px-12 py-6 bg-white text-purple-600 rounded-full text-2xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all"
                            >
                                Wish Made! Continue 🌟
                            </button>
                        </div>
                    )}

                    {candlesBlown.length < 5 && (
                        <div className="text-white text-xl bg-white/20 backdrop-blur-lg px-6 py-3 rounded-full mt-32">
                            Blow out {5 - candlesBlown.length} more candles! 🔒
                        </div>
                    )}
                </div>
            )}

            {/* Page 3: Pop the Balloons Game */}
            {currentPage === 3 && (
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-500 flex flex-col items-center justify-center overflow-hidden">
                    <div className="text-center mb-12 z-20">
                        <h1 className="text-6xl font-bold text-white mb-4">Pop the Balloons! 🎈</h1>
                        <p className="text-2xl text-white mb-4">Click each balloon to pop it!</p>
                        <div className="bg-white/20 backdrop-blur-lg rounded-full px-8 py-4 inline-block">
                            <span className="text-3xl font-bold text-white">{balloonsPop.length} / 8 Balloons Popped</span>
                        </div>
                    </div>

                    {/* Balloons Grid */}
                    <div className="grid grid-cols-4 gap-8 mb-12 z-20">
                        {[...Array(8)].map((_, i) => (
                            <div
                                key={i}
                                onClick={() => popBalloon(i)}
                                className={`cursor-pointer transform transition-all ${balloonsPop.includes(i) ? 'scale-0' : 'hover:scale-110'}`}
                            >
                                {!balloonsPop.includes(i) ? (
                                    <div className="relative">
                                        <div
                                            className="w-24 h-32 rounded-full shadow-2xl animate-bounce"
                                            style={{
                                                backgroundColor: ['#FF69B4', '#00CED1', '#FFD700', '#9370DB', '#32CD32', '#FF6347', '#FF1493', '#00BFFF'][i],
                                                animationDelay: `${i * 0.1}s`,
                                                animationDuration: '2s'
                                            }}
                                        >
                                            <div className="absolute top-4 left-6 w-8 h-8 bg-white/40 rounded-full"></div>
                                        </div>
                                        <div className="w-1 h-16 bg-gray-700 mx-auto"></div>
                                    </div>
                                ) : (
                                    <div className="text-6xl">💥</div>
                                )}
                            </div>
                        ))}
                    </div>

                    {balloonsPop.length >= 8 && (
                        <div className="animate-bounce">
                            <button
                                onClick={nextPage}
                                className="px-12 py-6 bg-white text-cyan-600 rounded-full text-2xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all"
                            >
                                All Popped! Continue 🎉
                            </button>
                        </div>
                    )}

                    {balloonsPop.length < 8 && (
                        <div className="text-white text-xl bg-white/20 backdrop-blur-lg px-6 py-3 rounded-full">
                            Pop {8 - balloonsPop.length} more balloons! 🔒
                        </div>
                    )}
                </div>
            )}

            {/* Page 4: Memory Card Matching */}
            {currentPage === 4 && (
                <div className="absolute inset-0 bg-gradient-to-br from-orange-600 via-red-500 to-pink-600 flex flex-col items-center justify-center overflow-y-auto py-12">
                    <div className="text-center mb-8">
                        <h1 className="text-6xl font-bold text-white mb-4">Your Amazing Qualities! 🌟</h1>
                        <p className="text-2xl text-white mb-4">Select all the cards to reveal your impact!</p>
                        <div className="bg-white/20 backdrop-blur-lg rounded-full px-8 py-4 inline-block">
                            <span className="text-3xl font-bold text-white">{selectedMemories.length} / 6 Qualities</span>
                        </div>
                    </div>

                    {/* Memory Cards */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl px-8">
                        {[
                            { icon: Trophy, title: "Champion Maker", desc: "You create winners in sports and life!", bg: "from-yellow-400 to-orange-500" },
                            { icon: Heart, title: "Caring Mentor", desc: "Your kindness inspires us daily!", bg: "from-pink-400 to-red-500" },
                            { icon: Zap, title: "Energy Source", desc: "Your enthusiasm is contagious!", bg: "from-purple-400 to-pink-500" },
                            { icon: Target, title: "Goal Setter", desc: "You help us aim higher!", bg: "from-blue-400 to-cyan-500" },
                            { icon: Award, title: "Excellence Driver", desc: "You demand our best!", bg: "from-green-400 to-teal-500" },
                            { icon: Crown, title: "True Leader", desc: "You lead by example always!", bg: "from-indigo-400 to-purple-500" }
                        ].map((item, i) => (
                            <div
                                key={i}
                                onClick={() => selectMemory(i)}
                                className={`cursor-pointer transform transition-all duration-500 ${selectedMemories.includes(i) ? 'scale-105 rotate-0' : 'scale-100 rotate-2 hover:rotate-0 hover:scale-105'
                                    }`}
                            >
                                <div className={`bg-gradient-to-br ${item.bg} rounded-3xl p-8 shadow-2xl border-4 ${selectedMemories.includes(i) ? 'border-white' : 'border-white/30'
                                    }`}>
                                    <item.icon className={`w-16 h-16 mx-auto mb-4 ${selectedMemories.includes(i) ? 'text-white animate-bounce' : 'text-white/70'}`} />
                                    <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                                    <p className={`text-lg ${selectedMemories.includes(i) ? 'text-white' : 'text-white/80'}`}>{item.desc}</p>
                                    {selectedMemories.includes(i) && (
                                        <div className="mt-4 text-4xl animate-bounce">✨</div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {selectedMemories.length >= 6 && (
                        <div className="mt-12 animate-bounce">
                            <button
                                onClick={nextPage}
                                className="px-12 py-6 bg-white text-red-600 rounded-full text-2xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all"
                            >
                                All Revealed! Continue 💫
                            </button>
                        </div>
                    )}

                    {selectedMemories.length < 6 && (
                        <div className="mt-12 text-white text-xl bg-white/20 backdrop-blur-lg px-6 py-3 rounded-full">
                            Select {6 - selectedMemories.length} more qualities! 🔒
                        </div>
                    )}
                </div>
            )}

            {/* Page 5: Wish Selection */}
            {currentPage === 5 && (
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex flex-col items-center justify-center">
                    <div className="text-center mb-12 max-w-4xl px-8">
                        <h1 className="text-6xl font-bold text-white mb-6">Make Birthday Wishes! 🌠</h1>
                        <p className="text-2xl text-pink-200 mb-8">Select your wishes for Coach Anisha's special year!</p>
                        <div className="bg-white/20 backdrop-blur-lg rounded-full px-8 py-4 inline-block mb-8">
                            <span className="text-3xl font-bold text-white">{wishes.length} / 3 Wishes Selected</span>
                        </div>

                        {/* Wish Options */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[
                                { emoji: "🏆", text: "More championships and victories!" },
                                { emoji: "💪", text: "Health and strength always!" },
                                { emoji: "🌟", text: "Success in every endeavor!" },
                                { emoji: "😊", text: "Endless joy and happiness!" },
                                { emoji: "🎯", text: "All goals and dreams achieved!" },
                                { emoji: "❤️", text: "Love and appreciation from all!" }
                            ].map((wish, i) => (
                                <button
                                    key={i}
                                    onClick={() => addWish(wish.text)}
                                    disabled={wishes.includes(wish.text)}
                                    className={`p-6 rounded-2xl text-left transform transition-all ${wishes.includes(wish.text)
                                            ? 'bg-gradient-to-r from-pink-500 to-purple-500 scale-105 border-4 border-white'
                                            : 'bg-white/10 hover:bg-white/20 hover:scale-105 border-2 border-white/30'
                                        } ${wishes.includes(wish.text) ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                                >
                                    <div className="text-5xl mb-3">{wish.emoji}</div>
                                    <p className="text-xl text-white font-semibold">{wish.text}</p>
                                    {wishes.includes(wish.text) && (
                                        <div className="mt-2 text-yellow-300 font-bold">✓ Wished!</div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {wishes.length >= 3 && (
                        <div className="mt-8 animate-bounce">
                            <button
                                onClick={nextPage}
                                className="px-12 py-6 bg-white text-purple-600 rounded-full text-2xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all"
                            >
                                Wishes Made! Continue ✨
                            </button>
                        </div>
                    )}

                    {wishes.length < 3 && (
                        <div className="mt-8 text-white text-xl bg-white/20 backdrop-blur-lg px-6 py-3 rounded-full">
                            Make {3 - wishes.length} more wishes! 🔒
                        </div>
                    )}
                </div>
            )}

            {/* Page 6: Gratitude Wall */}
            {currentPage === 6 && (
                <div className="absolute inset-0 bg-gradient-to-br from-rose-600 via-pink-600 to-purple-600 flex flex-col items-center justify-center overflow-y-auto py-12">
                    <div className="text-center mb-12 max-w-6xl px-8">
                        <h1 className="text-6xl font-bold text-white mb-6">Thank You Wall! 🙏</h1>
                        <p className="text-2xl text-pink-100 mb-12">Messages of gratitude for everything you do!</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[
                                "For believing in us when we didn't believe in ourselves 💪",
                                "For pushing us to be better every single day 🌟",
                                "For teaching us that failure is just a step to success 📈",
                                "For your patience and understanding ❤️",
                                "For making practice fun and challenging 🎯",
                                "For being more than a coach - a life mentor 🌈",
                                "For celebrating our victories, big and small 🎉",
                                "For your dedication and passion 🔥",
                                "For building not just athletes, but champions 🏆"
                            ].map((message, i) => (
                                <div
                                    key={i}
                                    className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border-2 border-white/30 transform hover:scale-105 transition-all"
                                    style={{
                                        animation: `fadeInUp 0.6s ease-out ${i * 0.1}s both`
                                    }}
                                >
                                    <p className="text-lg text-white font-semibold">{message}</p>
                                    <div className="mt-4 flex justify-center gap-2">
                                        <Heart className="w-6 h-6 text-pink-300 fill-pink-300 animate-pulse" />
                                        <Heart className="w-6 h-6 text-pink-300 fill-pink-300 animate-pulse" style={{ animationDelay: '0.2s' }} />
                                        <Heart className="w-6 h-6 text-pink-300 fill-pink-300 animate-pulse" style={{ animationDelay: '0.4s' }} />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={nextPage}
                            className="mt-12 px-12 py-6 bg-white text-pink-600 rounded-full text-2xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all"
                        >
                            Final Surprise! 🎁
                        </button>
                    </div>
                </div>
            )}

            {/* Page 7: Grand Finale with Fireworks */}
            {currentPage === 7 && (
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-900 to-red-900 flex items-center justify-center overflow-hidden">
                    {/* Fireworks */}
                    {showFireworks && [...Array(20)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute"
                            style={{
                                left: `${20 + Math.random() * 60}%`,
                                top: `${20 + Math.random() * 60}%`,
                                animation: `firework ${1 + Math.random()}s ease-out ${Math.random() * 2}s infinite`
                            }}
                        >
                            <div
                                className="w-4 h-4 rounded-full"
                                style={{
                                    backgroundColor: ['#FFD700', '#FF69B4', '#00CED1', '#FF6347', '#9370DB'][Math.floor(Math.random() * 5)]
                                }}
                            />
                        </div>
                    ))}

                    <div className="text-center max-w-5xl px-8 z-10">
                        <div className="mb-12">
                            <Sparkles className="w-24 h-24 text-yellow-300 mx-auto mb-6 animate-spin" style={{ animationDuration: '3s' }} />
                            <h1 className="text-8xl font-bold text-white mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                                Happy Birthday!
                            </h1>
                            <h2 className="text-6xl font-bold text-yellow-300 mb-8 animate-pulse">
                                Coach Anisha
                            </h2>
                        </div>

                        <div className="bg-white/20 backdrop-blur-2xl rounded-3xl p-12 shadow-2xl border-4 border-white/40 mb-8">
                            <p className="text-4xl text-white leading-relaxed mb-8 font-bold">
                                Thank you for being our:
                            </p>
                            <div className="grid grid-cols-2 gap-6 text-2xl text-white mb-8">
                                {[
                                    { icon: Trophy, text: "Champion Maker" },
                                    { icon: Heart, text: "Caring Mentor" },
                                    { icon: Star, text: "Inspiration" },
                                    { icon: Crown, text: "True Leader" }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 justify-center bg-white/10 rounded-xl p-4">
                                        <item.icon className="w-10 h-10 text-yellow-300" />
                                        <span>{item.text}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="text-3xl text-pink-200 font-semibold italic">
                                "You don't just train athletes — you build champions for life!" 🌟
                            </p>
                        </div>

                        <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-3xl p-8 shadow-2xl">
                            <p className="text-3xl text-white font-bold mb-4">
                                May this year bring you:
                            </p>
                            <div className="grid grid-cols-2 gap-4 text-xl text-white">
                                {wishes.map((wish, i) => (
                                    <div key={i} className="flex items-center gap-3 bg-white/20 rounded-xl p-3">
                                        <Star className="w-6 h-6 text-yellow-300 fill-yellow-300" />
                                        <span>{wish}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-12 flex justify-center gap-8">
                            {['🎉', '🎂', '🎈', '🎊', '🎁', '💝'].map((emoji, i) => (
                                <div
                                    key={i}
                                    className="w-20 h-20 bg-gradient-to-br from-white/30 to-white/10 rounded-full flex items-center justify-center text-5xl animate-bounce backdrop-blur-lg"
                                    style={{ animationDelay: `${i * 0.1}s` }}
                                >
                                    {emoji}
                                </div>
                            ))}
                        </div>

                        {isPlaying && (
                            <div className="mt-8 flex items-center justify-center gap-3 text-white text-2xl bg-white/20 backdrop-blur-lg rounded-full px-8 py-4">
                                <Music className="w-8 h-8 animate-pulse" />
                                <span>🎵 Birthday Song Playing 🎵</span>
                            </div>
                        )}

                        <div className="mt-8 text-pink-200 text-2xl font-semibold">
                            With love and gratitude, always! ❤️
                        </div>
                    </div>
                </div>
            )}

            {/* Progress Navigation */}
            {currentPage > 0 && (
                <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-50 bg-black/30 backdrop-blur-lg px-6 py-3 rounded-full">
                    {[...Array(totalPages - 1)].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => goToPage(i + 1)}
                            disabled={!unlockedPages.includes(i + 1)}
                            className={`transition-all ${currentPage === i + 1
                                    ? 'w-10 h-4 bg-white rounded-full'
                                    : unlockedPages.includes(i + 1)
                                        ? 'w-4 h-4 bg-white/60 rounded-full hover:bg-white/80 cursor-pointer'
                                        : 'w-4 h-4 bg-white/20 rounded-full cursor-not-allowed'
                                }`}
                        >
                            {!unlockedPages.includes(i + 1) && (
                                <Lock className="w-3 h-3 text-white/50" />
                            )}
                        </button>
                    ))}
                </div>
            )}

            {/* Heart Counter (Top Left) */}
            {currentPage > 0 && currentPage !== 1 && (
                <div className="fixed top-6 left-6 z-50 bg-white/20 backdrop-blur-lg px-6 py-3 rounded-full flex items-center gap-3">
                    <Heart className="w-8 h-8 text-pink-500 fill-pink-500" />
                    <span className="text-2xl font-bold text-white">{clickedHearts}</span>
                </div>
            )}

            {/* Styles moved to index.css for Vite compatibility */}
        </div>
    );
}