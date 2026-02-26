'use client';

import { useState } from 'react';

const plans = [
    {
        name: 'Free',
        price: { monthly: 0, yearly: 0 },
        description: '개인 사용자를 위한 기본 기능 체험',
        features: ['Basic AI writing (제한적)', 'Grammar check', '1 User'],
        buttonText: '시작하기',
    },
    {
        name: 'Pro',
        price: { monthly: 19, yearly: 15 },
        description: '전문 작가와 크리에이터를 위한 모든 기능',
        features: ['Everything in Free', 'Brand Voice 설정', '50+ Languages 번역', '우선 고객 지원'],
        buttonText: '무료 체험 시작',
        popular: true,
    },
    {
        name: 'Enterprise',
        price: { monthly: 49, yearly: 39 },
        description: '팀 협업과 보안이 필요한 기업용',
        features: ['Everything in Pro', 'Custom Templates', 'SSO & 보안 기능', '전담 계정 매니저'],
        buttonText: '영업팀 문의',
    },
];

export default function Pricing() {
    const [isYearly, setIsYearly] = useState(false);

    return (
        <section className="py-24 bg-gray-50 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-extrabold text-gray-900 mb-4">합리적인 요금제</h2>
                    <p className="text-lg text-gray-600 mb-8">비즈니스 규모에 맞는 최적의 플랜을 선택하세요.</p>

                    <div className="flex justify-center items-center space-x-4">
                        <span className={`text-sm ${!isYearly ? 'font-bold text-gray-900' : 'text-gray-500'}`}>월간</span>
                        <button
                            onClick={() => setIsYearly(!isYearly)}
                            className="relative w-14 h-8 bg-indigo-600 rounded-full p-1 transition-colors focus:outline-none"
                        >
                            <div className={`w-6 h-6 bg-white rounded-full transition-transform ${isYearly ? 'translate-x-6' : 'translate-x-0'}`} />
                        </button>
                        <span className={`text-sm ${isYearly ? 'font-bold text-gray-900' : 'text-gray-500'}`}>
                            연간 <span className="text-indigo-600 font-medium">(-20%)</span>
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative p-8 rounded-3xl bg-white border shadow-sm flex flex-col ${plan.popular ? 'border-indigo-600 ring-4 ring-indigo-50' : 'border-gray-200'
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest">
                                    Most Popular
                                </div>
                            )}

                            <div className="mb-8">
                                <h4 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h4>
                                <div className="flex items-baseline space-x-1">
                                    <span className="text-4xl font-extrabold text-gray-900">
                                        ${isYearly ? plan.price.yearly : plan.price.monthly}
                                    </span>
                                    <span className="text-gray-500">/월</span>
                                </div>
                                <p className="mt-4 text-sm text-gray-600 h-10">{plan.description}</p>
                            </div>

                            <button
                                className={`w-full py-4 rounded-xl font-bold transition-all mb-8 ${plan.popular
                                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {plan.buttonText}
                            </button>

                            <ul className="space-y-4 flex-1">
                                {plan.features.map((feature, fIndex) => (
                                    <li key={fIndex} className="flex items-center text-sm text-gray-600">
                                        <svg className="w-5 h-5 text-indigo-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
