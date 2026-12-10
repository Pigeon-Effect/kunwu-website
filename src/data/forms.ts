/**
 * The two application forms – the ONE definition of their content, in both languages.
 *
 * It drives three things, so they can never drift apart:
 *   - the PDF forms, typeset with XeLaTeX by `npm run forms` (scripts/forms/) → public/forms/*.pdf
 *     (fillable: every answer is a PDF form field)
 *   - the forms on the Apply page (src/components/FormFill.astro), which fill those PDFs in the browser
 *   - the names of the PDF form fields (see `pdfName`): letters only, no "_" or "." (LaTeX/PDF)
 *
 * Content is the school's own forms (src/assets/forms/*.pdf, Dec 2026), with three changes:
 *   - the medical form names this school (the source named "Shaolin, Wudang, Plum Blossom, Traditional Kung Fu
 *     Art Center"), and refers to "the applicant named above" instead of "[Student's Name]"
 *   - the medical form has a section for the doctor (name, hospital, signature, stamp), which its title asked for
 *   - the fee is the registration fee of €200 the site names (the source: "application fee of USD 200"; corrected by
 *     the site owner, 2026-12-10)
 * After changing anything here: `npm run forms`.
 *
 * Plain TypeScript without imports: scripts/forms/build.mjs loads this file with Node's type stripping.
 */

export type L = { en: string; zh: string };
export type FormLang = keyof L;
/** share of the column: fields of 1/2 or 1/3 stand side by side */
export type Width = 1 | 0.5 | 0.33;

export interface Option {
  value: string;
  label: L;
}

export type Item =
  /** one line */
  | { kind: 'text'; name: string; label: L; width?: Width; type?: 'text' | 'email' | 'tel' | 'date'; autocomplete?: string; required?: boolean; by?: 'doctor' }
  /** several lines */
  | { kind: 'lines'; name: string; label: L; lines: number }
  /** tick boxes: `multiple` = any number, otherwise one; `other` adds "Other: ____" */
  | { kind: 'choice'; name: string; label: L; options: Option[]; multiple?: boolean; other?: boolean; details?: Details; width?: Width }
  /** a yes / no question with its boxes in a column on the right, and "If yes: ____" below */
  | { kind: 'yesno'; name: string; label: L; details?: Details; order?: 'yes-no' | 'no-yes' }
  /** one box and a statement */
  | { kind: 'confirm'; name: string; label: L }
  /** printed text: a paragraph, optionally followed by a list */
  | { kind: 'note'; text: L; list?: L[] }
  /** signature and date, by hand (the date is also a field) */
  | { kind: 'sign'; label: L; date: string; stamp?: boolean };

export interface Details {
  name: string;
  label: L;
  lines?: number;
}

export interface Section {
  id: string;
  title: L;
  /** number the questions in this section 1, 2, 3 … */
  numbered?: boolean;
  /** completed by the doctor, not the applicant: shown on the website as a note only */
  by?: 'doctor';
  items: Item[];
}

export interface FormDef {
  id: 'application' | 'medical';
  /** public/forms/<file>-<lang>.pdf */
  file: string;
  title: L;
  subtitle?: L;
  sections: Section[];
}

const yes: L = { en: 'Yes', zh: '是' };
const no: L = { en: 'No', zh: '否' };
export const yesNoLabels = { yes, no };
const other: L = { en: 'Other', zh: '其他' };
export const otherLabel = other;
const ifYes: L = { en: 'If yes, please specify:', zh: '如是，请注明：' };

const school: L = {
  en: 'Kunwu International Shaolin Kung Fu Training Center',
  zh: '坤武功夫国际交流中心',
};

export const forms: FormDef[] = [
  {
    id: 'application',
    file: 'kunwu-application-form',
    title: { en: 'Student application form', zh: '学员报名表' },
    sections: [
      {
        id: 'personal',
        title: { en: 'Personal information', zh: '个人信息' },
        items: [
          { kind: 'text', name: 'fullName', label: { en: 'Full name', zh: '姓名' }, autocomplete: 'name', required: true },
          { kind: 'text', name: 'birthDate', label: { en: 'Date of birth', zh: '出生日期' }, width: 0.5, type: 'date', autocomplete: 'bday' },
          {
            kind: 'choice',
            name: 'gender',
            label: { en: 'Gender', zh: '性别' },
            width: 0.5,
            options: [
              { value: 'male', label: { en: 'Male', zh: '男' } },
              { value: 'female', label: { en: 'Female', zh: '女' } },
              { value: 'other', label: other },
            ],
          },
          { kind: 'text', name: 'nationality', label: { en: 'Nationality', zh: '国籍' }, width: 0.5, autocomplete: 'country-name' },
          { kind: 'text', name: 'passport', label: { en: 'Passport number', zh: '护照号码' }, width: 0.5 },
          { kind: 'yesno', name: 'visa', label: { en: 'Do you need a visa?', zh: '是否需要签证？' } },
          { kind: 'lines', name: 'address', label: { en: 'Address', zh: '地址' }, lines: 2 },
          { kind: 'text', name: 'phone', label: { en: 'Phone number', zh: '电话' }, width: 0.5, type: 'tel', autocomplete: 'tel' },
          { kind: 'text', name: 'email', label: { en: 'Email address', zh: '电子邮箱' }, width: 0.5, type: 'email', autocomplete: 'email' },
        ],
      },
      {
        id: 'training',
        title: { en: 'Training preferences', zh: '训练意向' },
        numbered: true,
        items: [
          {
            kind: 'choice',
            name: 'styles',
            label: { en: 'What martial arts styles are you interested in?', zh: '你对哪些武术感兴趣？' },
            multiple: true,
            other: true,
            options: [
              { value: 'shaolin', label: { en: 'Shaolin Kung Fu', zh: '少林功夫' } },
              { value: 'wudang', label: { en: 'Wudang Kung Fu', zh: '武当功夫' } },
              { value: 'taichi', label: { en: 'Tai Chi', zh: '太极拳' } },
              { value: 'qigong', label: { en: 'Qi Gong', zh: '气功' } },
            ],
          },
          { kind: 'lines', name: 'expectations', label: { en: 'What are your expectations for the training?', zh: '你对训练有什么期望？' }, lines: 2 },
          {
            kind: 'choice',
            name: 'stay',
            label: { en: 'How long would you like to stay?', zh: '你希望学习多长时间？' },
            other: true,
            options: [
              { value: 'week1', label: { en: '1 week', zh: '1 周' } },
              { value: 'weeks2', label: { en: '2 weeks', zh: '2 周' } },
              { value: 'month1', label: { en: '1 month', zh: '1 个月' } },
              { value: 'months3', label: { en: '3 months', zh: '3 个月' } },
            ],
          },
          { kind: 'text', name: 'arrival', label: { en: 'Arrival date', zh: '到达日期' }, width: 0.5, type: 'date' },
          { kind: 'text', name: 'departure', label: { en: 'Departure date', zh: '离开日期' }, width: 0.5, type: 'date' },
        ],
      },
      {
        id: 'background',
        title: { en: 'Experience and background', zh: '经历与背景' },
        numbered: true,
        items: [
          {
            kind: 'yesno',
            name: 'martialArts',
            label: { en: 'Do you have previous martial arts experience?', zh: '你以前练过武术吗？' },
            details: {
              name: 'martialArtsDetails',
              label: { en: 'If yes, please specify style(s) and years of practice:', zh: '如是，请注明拳种及练习年限：' },
            },
          },
          {
            kind: 'yesno',
            name: 'sports',
            label: { en: 'Do you have experience in other sports?', zh: '你有其他运动经历吗？' },
            details: { name: 'sportsDetails', label: ifYes },
          },
          {
            kind: 'yesno',
            name: 'conditions',
            label: {
              en: 'Do you have any medical conditions or physical limitations we should know about?',
              zh: '你是否有我们需要了解的疾病或身体限制？',
            },
            details: { name: 'conditionsDetails', label: { en: 'If yes, please explain:', zh: '如是，请说明：' } },
          },
          {
            kind: 'choice',
            name: 'languages',
            label: { en: 'Languages spoken', zh: '会说的语言' },
            multiple: true,
            other: true,
            options: [
              { value: 'english', label: { en: 'English', zh: '英语' } },
              { value: 'chinese', label: { en: 'Chinese', zh: '中文' } },
            ],
          },
        ],
      },
      {
        id: 'fee',
        title: { en: 'Registration fee', zh: '报名费' },
        items: [
          {
            kind: 'note',
            text: {
              en: 'A non-refundable registration fee of €200 is required to process your application.',
              zh: '处理报名申请须缴纳报名费 200 欧元，概不退还。',
            },
          },
          {
            kind: 'confirm',
            name: 'feeConfirmed',
            label: {
              en: 'I confirm that I will pay the €200 registration fee upon submission of this form.',
              zh: '本人确认在提交本表时缴纳 200 欧元报名费。',
            },
          },
        ],
      },
      {
        id: 'additional',
        title: { en: 'Additional information', zh: '补充信息' },
        items: [
          { kind: 'lines', name: 'motivation', label: { en: 'Why do you want to train at our school?', zh: '你为什么想来我们学校训练？' }, lines: 2 },
          { kind: 'lines', name: 'requests', label: { en: 'Any special requests or requirements?', zh: '你有什么特殊要求或需要吗？' }, lines: 2 },
        ],
      },
      {
        id: 'emergency',
        title: { en: 'Emergency contact', zh: '紧急联系人' },
        items: [
          { kind: 'text', name: 'emergencyName', label: { en: 'Name', zh: '姓名' } },
          { kind: 'text', name: 'emergencyRelation', label: { en: 'Relationship', zh: '关系' }, width: 0.5 },
          { kind: 'text', name: 'emergencyPhone', label: { en: 'Phone number', zh: '电话' }, width: 0.5, type: 'tel' },
        ],
      },
      {
        id: 'agreement',
        title: { en: 'Agreement and signature', zh: '声明与签名' },
        items: [
          {
            kind: 'note',
            text: {
              en: 'I confirm that all information provided above is true and accurate. I understand that martial arts training involves physical activity, and I take full responsibility for my participation. I also understand that the €200 registration fee is non-refundable and must be paid before my application is processed.',
              zh: '本人确认以上所填信息真实、准确。本人了解武术训练包含体力活动，并对自己的参与承担全部责任。本人亦了解 200 欧元报名费概不退还，且须在申请受理前缴清。',
            },
          },
          { kind: 'sign', label: { en: 'Signature', zh: '签名' }, date: 'signDate' },
        ],
      },
    ],
  },

  {
    id: 'medical',
    file: 'kunwu-medical-form',
    title: { en: 'Medical confirmation form', zh: '健康证明表' },
    subtitle: { en: 'To be signed and stamped by a designated doctor.', zh: '须由指定医生签字并盖章。' },
    sections: [
      {
        id: 'applicant',
        title: { en: 'Applicant', zh: '申请人' },
        items: [
          { kind: 'text', name: 'fullName', label: { en: 'Full name', zh: '姓名' }, autocomplete: 'name', required: true },
          { kind: 'text', name: 'birthDate', label: { en: 'Date of birth', zh: '出生日期' }, width: 0.33, type: 'date', autocomplete: 'bday' },
          { kind: 'text', name: 'nationality', label: { en: 'Nationality', zh: '国籍' }, width: 0.33, autocomplete: 'country-name' },
          { kind: 'text', name: 'phone', label: { en: 'Phone number', zh: '电话' }, width: 0.33, type: 'tel', autocomplete: 'tel' },
          { kind: 'text', name: 'emergencyName', label: { en: 'Emergency contact', zh: '紧急联系人' }, width: 0.5 },
          { kind: 'text', name: 'emergencyPhone', label: { en: 'Emergency contact phone', zh: '紧急联系人电话' }, width: 0.5, type: 'tel' },
        ],
      },
      {
        id: 'health',
        title: { en: 'Health declaration', zh: '健康申报' },
        numbered: true,
        items: [
          {
            kind: 'yesno',
            order: 'no-yes',
            name: 'medicalAttention',
            label: {
              en: 'Do you have any medical conditions that require professional medical attention?',
              zh: '你是否患有需要专业医疗护理的疾病？',
            },
            details: { name: 'medicalAttentionDetails', label: ifYes },
          },
          {
            kind: 'yesno',
            order: 'no-yes',
            name: 'medications',
            label: { en: 'Are you currently taking any medications?', zh: '你目前是否正在服用药物？' },
            details: {
              name: 'medicationsDetails',
              label: { en: 'If yes, please list the medications and the reason for use:', zh: '如是，请列出药物名称及用药原因：' },
              lines: 2,
            },
          },
          {
            kind: 'yesno',
            order: 'no-yes',
            name: 'allergies',
            label: { en: 'Do you have any allergies?', zh: '你是否有过敏症？' },
            details: {
              name: 'allergiesDetails',
              label: {
                en: 'If yes, please specify, including food, medicine or environmental allergies:',
                zh: '如是，请注明，包括食物、药物或环境过敏：',
              },
              lines: 2,
            },
          },
          {
            kind: 'yesno',
            order: 'no-yes',
            name: 'chronic',
            label: { en: 'Do you have any chronic illnesses or diseases?', zh: '你是否患有慢性病？' },
            details: { name: 'chronicDetails', label: ifYes },
          },
          {
            kind: 'yesno',
            order: 'no-yes',
            name: 'contagious',
            label: {
              en: 'Do you have any contagious diseases (e.g. tuberculosis, hepatitis, COVID-19)?',
              zh: '你是否患有传染病（如肺结核、肝炎、新冠肺炎等）？',
            },
            details: { name: 'contagiousDetails', label: ifYes },
          },
          {
            kind: 'yesno',
            order: 'no-yes',
            name: 'injuries',
            label: {
              en: 'Do you have any injuries, disabilities or physical conditions that may affect training?',
              zh: '你是否有可能影响训练的伤病、残疾或身体状况？',
            },
            details: { name: 'injuriesDetails', label: ifYes },
          },
          {
            kind: 'yesno',
            order: 'no-yes',
            name: 'heart',
            label: {
              en: 'Do you have any heart conditions, high blood pressure or respiratory issues?',
              zh: '你是否有心脏疾病、高血压或呼吸系统问题？',
            },
            details: { name: 'heartDetails', label: ifYes },
          },
          {
            kind: 'yesno',
            order: 'no-yes',
            name: 'surgery',
            label: { en: 'Have you had any recent surgeries or medical treatments?', zh: '你近期是否接受过手术或医疗治疗？' },
            details: { name: 'surgeryDetails', label: ifYes },
          },
        ],
      },
      {
        id: 'responsibility',
        title: { en: 'Medical responsibility agreement', zh: '健康责任声明' },
        items: [
          {
            kind: 'note',
            text: {
              en: `I, the applicant named above, confirm that I am in good health and capable of participating in physical training at the ${school.en}. I do not have any medical conditions that require immediate professional medical attention.`,
              zh: `本人，即上述申请人，确认身体健康，能够参加${school.zh}的体能训练；本人没有需要立即接受专业医疗护理的疾病。`,
            },
          },
          {
            kind: 'note',
            text: { en: 'I acknowledge that:', zh: '本人知悉：' },
            list: [
              { en: 'If I have any medical conditions, I will inform the school before training.', zh: '如本人患有任何疾病，将在训练前告知学校；' },
              {
                en: 'If I require any medications, I will bring them with me and take full responsibility for their use.',
                zh: '如本人需要服用药物，将自行携带，并对用药承担全部责任；',
              },
              {
                en: 'I am responsible for informing the school of any allergies, diseases or conditions that may affect my health during training.',
                zh: '本人有责任将可能在训练期间影响健康的过敏症、疾病或身体状况告知学校；',
              },
              { en: 'The school is not responsible for any pre-existing medical conditions or injuries.', zh: '学校对本人既往的疾病或伤病不承担责任。' },
            ],
          },
          {
            kind: 'note',
            text: {
              en: 'I understand that martial arts training is physically demanding, and I take full responsibility for my health and well-being during my stay at the school.',
              zh: '本人了解武术训练对体能要求很高，并对在校期间自身的健康与安全承担全部责任。',
            },
          },
          { kind: 'sign', label: { en: 'Signature of the applicant', zh: '申请人签名' }, date: 'applicantSignDate' },
        ],
      },
      {
        id: 'doctor',
        title: { en: 'Confirmation by the doctor', zh: '医生证明' },
        by: 'doctor',
        items: [
          {
            kind: 'note',
            text: {
              en: 'I have examined the applicant named above. To the best of my knowledge, they are fit to take part in intensive physical training.',
              zh: '本人已为上述申请人进行检查。据本人所知，其身体状况适合参加高强度体能训练。',
            },
          },
          { kind: 'text', name: 'doctorName', label: { en: 'Name of the doctor', zh: '医生姓名' }, width: 0.5, by: 'doctor' },
          { kind: 'text', name: 'doctorPhone', label: { en: 'Phone number', zh: '电话' }, width: 0.5, by: 'doctor' },
          { kind: 'text', name: 'doctorInstitution', label: { en: 'Hospital or clinic, address', zh: '医院或诊所及地址' }, by: 'doctor' },
          { kind: 'sign', label: { en: 'Signature of the doctor', zh: '医生签名' }, date: 'doctorSignDate', stamp: true },
        ],
      },
    ],
  },
];

export const schoolName = school;

/** Label of the stamp box and of the date next to every signature */
export const stampLabel: L = { en: 'Official stamp', zh: '盖章' };
export const dateLabel: L = { en: 'Date', zh: '日期' };

/** PDF field name of one box of a choice: `gender` + `male` → `genderMale` */
export const pdfName = (name: string, value: string): string => name + value.charAt(0).toUpperCase() + value.slice(1);
/** PDF field name of the text after "Other" */
export const otherTextName = (name: string): string => `${name}OtherText`;

export const formById = (id: FormDef['id']): FormDef => {
  const form = forms.find((f) => f.id === id);
  if (!form) throw new Error(`No form "${id}"`);
  return form;
};

/** Path of a form's PDF inside public/ */
export const formPdf = (form: FormDef, lang: FormLang): string => `forms/${form.file}-${lang}.pdf`;
