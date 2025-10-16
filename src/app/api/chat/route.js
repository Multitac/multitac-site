/*
import { NextResponse } from 'next/server';

let conversationHistory = [];

const knowledgeBase = {
  cordura: [
    "Cordura — це надміцний поліамідний матеріал, який використовується для виготовлення рюкзаків, ременів та військового спорядження. Витримує абразію і воду.",
    "Cordura буває різної щільності: 500D, 1000D, 1100D. Чим вище D, тим міцніше та товще полотно.",
    "Cordura часто має водовідштовхувальне покриття та посилене плетення ниток."
  ],
  oxford: [
    "Oxford — це легкий, водостійкий поліестер, використовується для тактичних сумок та чохлів.",
    "Від Cordura відрізняється меншою міцністю, але Oxford легший та гнучкіший.",
    "Oxford буває з різною щільністю: 600D, 900D, що визначає його зносостійкість."
  ],
  molle: [
    "Molle — це система кріплення для тактичних сумок і жилетів, що дозволяє прилаштовувати підсумки і аксесуари.",
    "Molle складається з горизонтальних строп і петльових кріплень."
  ],
  belt: [
    "Тактичні ремені бувають з Cordura або нейлону, з металевою фурнітурою, регуляторами довжини і системою швидкого скидання.",
    "Ремені підходять для носіння зброї, тактичного спорядження та спорядження MOLLE."
  ]
};

// Функція для пошуку знань по ключових словах
function findKnowledge(message) {
  const msg = message.toLowerCase();
  for (const key in knowledgeBase) {
    if (msg.includes(key)) {
      const answers = knowledgeBase[key];
      return answers[Math.floor(Math.random() * answers.length)];
    }
  }

  const genericReplies = [
    "Це цікаве питання про спорядження! Можу уточнити деталі трохи пізніше.",
    "Хмм… можу сказати загальні речі про тактичне спорядження, але дай трохи часу.",
    "Розкажи трохи більше про те, що саме цікавить: ремінь, рюкзак чи матеріал?",
    "Якщо хочеш, можу з'єднати тебе з нашим консультантом, який підкаже детально 🙂"
  ];

  const index = Math.floor(Math.random() * genericReplies.length);
  return genericReplies[index];
}

export async function POST(req) {
  try {
    const { message } = await req.json();

    conversationHistory.push({ role: "user", content: message });
    const reply = findKnowledge(message);
    conversationHistory.push({ role: "assistant", content: reply });

    return NextResponse.json({ reply });
*/