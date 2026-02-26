export default function CTASection() {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-indigo-600">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl font-extrabold text-white mb-6">
                    글쓰기를 혁신할 준비가 되셨나요?
                </h2>
                <p className="text-xl text-indigo-100 mb-10">
                    10,000명 이상의 작가와 함께하세요. 신용카드 정보 입력 없이 무료로 시작할 수 있습니다.
                </p>
                <button className="px-10 py-4 bg-white text-indigo-600 font-bold rounded-xl shadow-xl hover:bg-gray-50 transition-colors">
                    무료 체험 시작
                </button>
            </div>
        </section>
    );
}
