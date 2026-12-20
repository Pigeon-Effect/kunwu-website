/**
 * The words of the home page: a short introduction to the school, then the seven steps from choosing a master to
 * the first day of training.
 *
 * The steps follow the school's own text (Dec 2026) point by point – the same facts, nothing added – rewritten in
 * both languages to read calmly and well (the site owner's wish, 2026-12-10). The introduction draws only on what
 * the site already says elsewhere: the masters (src/data/masters.ts), the program and the day (/training).
 */
type L<T = string> = { en: T; zh: T };

export interface Intro {
  /** the first sentence, set larger */
  lede: L;
  paragraphs: L<string[]>;
  /** the bridge to the steps */
  onward: L;
}

export const intro: Intro = {
  lede: {
    en: 'Kunwu is a school of traditional Chinese kung fu in Heze, in the southwest of Shandong.',
    zh: '坤武国际功夫文化中心坐落于鲁西南的菏泽，是一所传习中国传统功夫的学校。',
  },
  paragraphs: {
    en: [
      'Three masters teach here, all of them lay disciples of the Shaolin Temple; two carry on Meihua Quan, the Plum Blossom Fist, a national intangible cultural heritage. Shaolin kung fu is the root of the training, and around it grow Tai Chi, Wing Chun, the weapons, and the quiet work of breath and stillness.',
      'Students come from many countries and stay for a week or for months. They live at the school, share its table and keep its rhythm: Tai Chi at first light, kung fu in the morning and the afternoon, a class in the evening, rest at the weekend. Everyone trains together – and each is also given training suited to their own body.',
      'Technique is taught with precision. Martial virtue comes first.',
    ],
    zh: [
      '三位师父皆为少林寺俗家弟子，其中两位传承国家级非物质文化遗产梅花拳。课程以少林功夫为根本，兼修太极、咏春与兵器，并以调息、静坐等内修功夫相辅。',
      '学员来自世界各地，短则一周，长则数月，同住校内，同桌而食，同守一份作息：晨起太极，上下午练功，晚间上课，周末休息。统一大课之外，亦依每人体质量身调整训练。',
      '招式求精，武德为先。',
    ],
  },
  onward: {
    en: 'Seven steps lead from choosing a master to the first morning of training.',
    zh: '从择师到入门，共有七步。',
  },
};

export interface Step {
  title: L;
  /** a heading above the points (step 1: the master) */
  subtitle?: L;
  /** the points */
  items: L<string[]>;
  /** a line after the points */
  after?: L;
  /** a link to one of the site's pages after the points (step 1: the masters) */
  more?: { route: 'master'; label: L };
  /** the school's word of advice (温馨提示 in its text) – one or more lines */
  tip: L<string[]>;
}

export const steps: Step[] = [
  {
    title: { en: 'Choose your master', zh: '择师而从' },
    // no name here (2026-12-20): the masters are introduced on their own page
    items: {
      en: [
        'Three masters teach at Kunwu, all of them lay disciples of the Shaolin Temple.',
        'Each has his own path and his own strengths in kung fu – read about them before you choose.',
      ],
      zh: ['坤武有三位师父授课，皆为少林寺俗家弟子。', '三位师父各有其道、各有所长——择师之前，不妨先细读他们的经历。'],
    },
    more: { route: 'master', label: { en: 'The masters', zh: '师资介绍' } },
    tip: {
      en: [
        'Choose a master with your heart, not by pictures and promotion.',
        'Only with a true teacher does a training hall become a place of the Way.',
      ],
      zh: ['择师，莫凭图文；', '良师在心，道场方有真意。'],
    },
  },
  {
    title: { en: 'Visa first', zh: '签证先行' },
    items: {
      en: [
        'For stays of up to 30 days, many passports need no visa – please check the current rules for yours.',
        'For longer stays, the F visa for cultural exchange allows up to 180 days. We issue your letter of invitation free of charge, within about five working days.',
        'Your passport should be valid for at least six more months.',
      ],
      zh: [
        '停留三十天以内：多国护照可免签入境，请以本国现行政策为准。',
        '停留更久：可办理F字文化交流签证，最长停留一百八十天；邀请函由本中心免费出具，约五个工作日。',
        '护照有效期须剩余六个月以上。',
      ],
    },
    tip: {
      en: ['Confirm the visa rules before you book a flight. A few minutes now spare you a great deal later.'],
      zh: ['订票之前，先核签证。片刻之功，可省日后诸多周折。'],
    },
  },
  {
    title: { en: 'Reserve your place', zh: '预订名额' },
    items: {
      en: [
        'The registration fee of €200, paid by bank transfer, holds your place.',
        'The school then contacts you about your stay. You pay for it all at once in advance, or a part ahead and the rest on arrival.',
        'You also receive our guide to the school: what to bring, how to travel, and how to reach your driver.',
      ],
      zh: [
        '银行转账支付报名费200欧元，即可预留名额。',
        '随后学校将与你联系，商定学习安排。学费可一次性提前付清，也可先付一部分，余款到校后再付。',
        '同时获取入校指引：备物清单、出行路线，以及对接司机的联系方式。',
      ],
    },
    tip: {
      en: ['Places are few, so that the master can give every student his full attention. If your dates matter, reserve early.'],
      zh: ['名额有限，方能使师父用心指导每一位学员。若有心仪的时段，宜尽早预订。'],
    },
  },
  {
    title: { en: 'Travel to Heze', zh: '前往菏泽' },
    items: {
      en: [
        'From Beijing: by high-speed train to Heze East.',
        'From Heze, the last stretch to the school by car.',
        'Ideally, arrive at the school before 9 pm.',
      ],
      zh: ['自北京：乘高铁至菏泽东站。', '抵达菏泽后，乘车前往校区。', '建议晚九点前到校报到。'],
    },
    tip: {
      en: [
        'Wherever you set out from, fly to Beijing first and travel on from there – it is the simplest way to Heze.',
        'There is no need to hurry: after a long journey, rest a night in Beijing and arrive with a clear head.',
      ],
      zh: ['无论从何处出发，都建议先飞抵北京，再由北京转往菏泽——这是最省心的路线。', '远道而来，不必急于一时：可在北京歇息一晚，养足精神再启程。'],
    },
  },
  {
    title: { en: 'Prepare your phone', zh: '手机备妥' },
    items: {
      en: [
        'Alipay and WeChat, each linked to your bank card before you leave.',
        'Amap (高德地图), the map that works reliably in China.',
        'A ride-hailing app, to call a car at a touch.',
        'A network tool, for Google, Instagram and WhatsApp.',
        'An eSIM, so that you are online the moment you land.',
      ],
      zh: [
        '支付宝与微信：出发前绑定银行卡。',
        '高德地图：在国内可正常使用的地图。',
        '打车软件：一键即可叫车。',
        '网络工具：用于谷歌、Instagram 与 WhatsApp。',
        '电子SIM卡：落地即可上网。',
      ],
    },
    tip: {
      en: ['Set everything up at home. Sorting out payments abroad, on an unsteady connection, costs time and nerves.'],
      zh: ['诸事宜在家中调试妥当。待到境外、网络不畅时再处理支付，徒增不便。'],
    },
  },
  {
    title: { en: 'Travel light', zh: '轻装简行' },
    items: {
      en: [
        'For training: T-shirts (no vests), and long trousers or shorts that cover the knee.',
        'Flat training shoes – or buy shoes and a training uniform once you are in Heze.',
        'Travel insurance: not required, but advised.',
        'Cash for your first few days, and the bank card linked to Alipay and WeChat.',
        'A humble, open mind, willing to learn.',
      ],
      zh: [
        '练功衣物：T恤（勿穿背心），长裤或过膝短裤。',
        '平底练功鞋；练功鞋与练功服亦可到菏泽后再购置。',
        '旅行保险：非强制，但建议购买。',
        '初到几日所需的现金，以及已绑定支付宝、微信的银行卡。',
        '一颗虚心好学、开放包容的心。',
      ],
    },
    tip: {
      en: ['Pack less than you think. Almost anything you forget can be bought in Heze.'],
      zh: ['行囊宜轻。遗忘之物，在菏泽大多可以买到。'],
    },
  },
  {
    title: { en: 'Arrive and begin', zh: '入门修习' },
    items: {
      en: [
        'Check in directly at the school.',
        'You may arrive on any day; Sunday is best, so that your first week begins on Monday.',
      ],
      zh: ['直接到校区办理报到。', '任何日期均可入校；以周日抵达为佳，周一即可开始一周的修习。'],
    },
    after: { en: 'Saturdays and Sundays are rest days.', zh: '周六、周日为休息日。' },
    tip: {
      en: [
        'No one learns every form in a week. Come on time, practise again and again, listen with a quiet mind – that is where martial arts begin.',
      ],
      zh: ['功夫非一周可成。按时到场，反复练习，静心聆听——此乃习武之本。'],
    },
  },
];
