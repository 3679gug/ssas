export default function Hero() {
    return (
        <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-indigo-50/50 to-white">
            <div className="max-w-7xl mx-auto text-center">
                <div className="inline-flex items-center px-4 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-sm font-medium text-indigo-600 mb-8">
                    <span className="w-2 h-2 rounded-full bg-indigo-500 mr-2 animate-pulse" />
                    새로운 AI 엔진 업데이트 v2.0
                </div>

                <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
                    AI와 함께 <br />
                    <span className="text-indigo-600">더 빠르게, 더 잘 쓰세요</span>
                </h1>

                <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                    아이디어를 몇 초 만에 완성된 콘텐츠로 바꿔보세요. <br />
                    블로그, 이메일, 광고 문구까지 WriteFlow가 당신의 글쓰기를 도와드립니다.
                </p>

                <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-16">
                    <button className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-colors">
                        무료 체험 시작
                    </button>
                    <button className="w-full sm:w-auto px-8 py-4 bg-white text-gray-700 font-bold rounded-xl border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all flex items-center justify-center">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        데모 보기
                    </button>
                </div>

                <div className="relative max-w-5xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden aspect-[16/10] flex flex-col">
                        {/* Mockup Top Bar */}
                        <div className="h-10 border-b border-gray-100 flex items-center px-4 space-x-2 bg-gray-50/50">
                            <div className="w-3 h-3 rounded-full bg-red-400" />
                            <div className="w-3 h-3 rounded-full bg-yellow-400" />
                            <div className="w-3 h-3 rounded-full bg-green-400" />
                            <div className="ml-4 h-5 w-48 bg-gray-200 rounded-full" />
                        </div>
                        {/* Mockup Content */}
                        <div className="flex-1 flex p-6 space-x-6 overflow-hidden">
                            <div className="w-1/4 space-y-4">
                                <div className="h-8 bg-indigo-100 rounded-lg w-full" />
                                <div className="h-4 bg-gray-100 rounded w-3/4" />
                                <div className="h-4 bg-gray-100 rounded w-full" />
                                <div className="h-4 bg-gray-100 rounded w-5/6" />
                                <div className="h-4 bg-gray-100 rounded w-2/3" />
                            </div>
                            <div className="flex-1 space-y-6">
                                <div className="h-4 bg-gray-100 rounded w-full" />
                                <div className="h-4 bg-gray-100 rounded w-full" />
                                <div className="h-4 bg-gray-100 rounded w-4/5" />
                                <div className="h-4 bg-gray-100 rounded w-full" />
                                <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center space-x-4">
                                    <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                                        </svg>
                                    </div>
                                    <div className="flex-1 h-3 bg-indigo-200 rounded-full" />
                                </div>
                                <div className="h-4 bg-gray-100 rounded w-3/4" />
                                <div className="h-4 bg-gray-100 rounded w-5/6" />
                            </div>
                        </div>
                    </div>
                    {/* Subtle Glow */}
                    <div className="absolute -z-10 top-0 left-1/2 -translate-x-1/2 w-3/4 h-3/4 bg-indigo-200/30 blur-[120px] rounded-full" />
                </div>
            </div>
        </section>
    );
}
