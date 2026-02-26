'use client';

import { useState } from 'react';

const faqs = [
    {
        question: '무료 체험은 어떻게 진행되나요?',
        answer: '회원가입 후 14일 동안 Pro 플랜의 모든 기능을 무료로 체험해 보실 수 있습니다. 신용카드 정보 입력이 필요하지 않습니다.',
    },
    {
        question: '구독 취소는 언제든지 가능한가요?',
        answer: '네, 대시보드의 설정 페이지에서 언제든지 구독을 취소할 수 있습니다. 취소 후에도 남은 구독 기간 동안은 서비스를 이용할 수 있습니다.',
    },
    {
        question: '데이터 보안은 안전한가요?',
        answer: 'WriteFlow는 최고 수준의 암호화 기술을 사용하여 사용자의 데이터를 보호합니다. 귀하의 콘텐츠는 오로지 귀하만이 접근할 수 있습니다.',
    },
    {
        question: '환불 정책이 있나요?',
        answer: '결제 후 7일 이내에 사용량이 거의 없는 경우 전액 환불이 가능합니다. 고객 센터로 문의해 주세요.',
    },
    {
        question: '지원하는 결제 수단은 무엇인가요?',
        answer: '국내외 모든 주요 신용카드 및 체크카드 결제를 지원하며, 카카오페이, 네이버페이 등 간편 결제도 가능합니다.',
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-extrabold text-gray-900 mb-4">자주 묻는 질문</h2>
                    <p className="text-lg text-gray-600">서비스 이용에 대해 궁금한 점을 확인하세요.</p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border border-gray-100 rounded-2xl overflow-hidden">
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full text-left px-8 py-6 flex justify-between items-center bg-gray-50/50 hover:bg-gray-100 transition-colors"
                            >
                                <span className="font-bold text-gray-900">{faq.question}</span>
                                <svg
                                    className={`w-5 h-5 text-gray-500 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {openIndex === index && (
                                <div className="px-8 py-6 bg-white border-t border-gray-100 animate-fadeIn">
                                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
