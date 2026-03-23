import React from 'react';

const Community = () => {
    return (
        <div className="flex-1 container mx-auto p-6 max-w-4xl overflow-y-auto">
            <header className="mb-8 mt-4 flex justify-between items-center border-b border-gray-700 pb-4">
                <div>
                    <h1 className="text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Community Opinions</h1>
                    <p className="text-gray-400 mt-1">Share your journey, ask questions, and motivate others.</p>
                </div>
                <button className="px-5 py-2 bg-primary text-white rounded font-medium hover:bg-primary-dark transition-colors shadow-lg">
                    + New Post
                </button>
            </header>

            <div className="space-y-6">
                <div className="glass-panel p-6 rounded-xl flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex-shrink-0 flex items-center justify-center font-bold text-xl">S</div>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold">Sarah Jenkins</h4>
                            <span className="text-xs px-2 py-0.5 bg-accent/20 text-accent rounded border border-accent/30 font-medium">VIP</span>
                            <span className="text-xs text-gray-500 ml-auto">2 hours ago</span>
                        </div>
                        <p className="text-gray-300">Just finished the core crusher routine from the VIP video lounge. Absolute fire! Highly recommend doing it after your heavy compound lifts.</p>
                        <div className="mt-3 flex gap-4 text-sm text-gray-400">
                            <button className="hover:text-primary transition-colors flex items-center gap-1">♥ 24 Likes</button>
                            <button className="hover:text-white transition-colors flex items-center gap-1">💬 5 Replies</button>
                        </div>
                    </div>
                </div>

                <div className="glass-panel p-6 rounded-xl flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex-shrink-0 flex items-center justify-center font-bold text-xl">M</div>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold">Mike T.</h4>
                            <span className="text-xs px-2 py-0.5 bg-gray-600 text-gray-300 rounded border border-gray-500 font-medium">Free</span>
                            <span className="text-xs text-gray-500 ml-auto">5 hours ago</span>
                        </div>
                        <p className="text-gray-300">Does anyone have tracking tips for when you are traveling without a scale? The macro calculator is great but I'm struggling logging food on the road.</p>
                        <div className="mt-3 flex gap-4 text-sm text-gray-400">
                            <button className="hover:text-primary transition-colors flex items-center gap-1">♥ 12 Likes</button>
                            <button className="hover:text-white transition-colors flex items-center gap-1">💬 8 Replies</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Community;
