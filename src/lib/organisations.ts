import type { LocaleString } from "@/lib/sampleData";

export type Organisation = {
  /** Also the file name of the logo: public/images/organisations/<slug>.webp */
  slug: string;
  name: string;
  full?: string;
  /** Left out while an organisation has no working site or page of its own. */
  url?: string;
  text: LocaleString;
  /** "dark": a light logo, shown on navy. "none": no logo found, the name takes its place. */
  logo?: "dark" | "none";
};

type Region = { region: "france" | "bangladesh" | "global"; groups: { key?: "unions" | "associations" | "international" | "regional"; items: Organisation[] }[] };

/** Journalists' organisations by region. The homepage shows the first three of each. Listing one says nothing about a partnership. */
export const organisations: Region[] = [
  {
    region: "france",
    groups: [
      {
        key: "unions",
        items: [
          { slug: "snj", name: "SNJ", full: "Syndicat National des Journalistes", url: "https://www.snj.fr/", logo: "dark", text: {
            en: "One of France's oldest and leading journalists' unions, founded in 1918. It defends journalists' rights, professional ethics, press freedom and editorial independence.",
            fr: "L'un des plus anciens et des principaux syndicats de journalistes en France, fondé en 1918. Il défend les droits des journalistes, la déontologie, la liberté de la presse et l'indépendance éditoriale.",
            bn: "১৯১৮ সালে প্রতিষ্ঠিত ফ্রান্সের অন্যতম প্রাচীন ও প্রধান সাংবাদিক ইউনিয়ন। সাংবাদিকদের অধিকার, পেশাগত নৈতিকতা, সংবাদমাধ্যমের স্বাধীনতা ও সম্পাদকীয় স্বাধীনতা রক্ষা করে।" } },
          { slug: "snjcgt", name: "SNJ-CGT", full: "Syndicat National des Journalistes CGT", url: "https://www.snjcgt.fr/", text: {
            en: "A journalists' union affiliated with the CGT, one of France's major trade union confederations. It campaigns for better salaries, job security, working conditions and freedom of information.",
            fr: "Syndicat de journalistes affilié à la CGT, l'une des grandes confédérations syndicales françaises. Il agit pour les salaires, la sécurité de l'emploi, les conditions de travail et la liberté d'informer.",
            bn: "ফ্রান্সের অন্যতম বড় শ্রমিক কনফেডারেশন সিজিটি-র অন্তর্ভুক্ত সাংবাদিক ইউনিয়ন। ভালো বেতন, চাকরির নিরাপত্তা, কাজের পরিবেশ ও তথ্যের স্বাধীনতার জন্য কাজ করে।" } },
          { slug: "cfdt", name: "CFDT-Journalistes", url: "https://cfdt-journalistes.fr/", text: {
            en: "The journalists' branch of the CFDT trade union confederation. It represents journalists across media sectors and works for better employment rights, professional recognition and working conditions.",
            fr: "La branche des journalistes de la confédération CFDT. Elle représente les journalistes de tous les médias et œuvre pour leurs droits, la reconnaissance du métier et de meilleures conditions de travail.",
            bn: "সিএফডিটি শ্রমিক কনফেডারেশনের সাংবাদিক শাখা। বিভিন্ন গণমাধ্যমের সাংবাদিকদের প্রতিনিধিত্ব করে এবং চাকরির অধিকার, পেশাগত স্বীকৃতি ও কাজের পরিবেশ উন্নয়নে কাজ করে।" } },
          { slug: "sgjfo", name: "SGJ-FO", full: "Syndicat Général des Journalistes Force Ouvrière", url: "https://www.force-ouvriere.fr/", text: {
            en: "A journalists' union affiliated with Force Ouvrière (FO). It defends journalists' employment rights, salaries, collective bargaining and professional independence.",
            fr: "Syndicat de journalistes affilié à Force Ouvrière (FO). Il défend les droits, les salaires, la négociation collective et l'indépendance professionnelle des journalistes.",
            bn: "ফোর্স উভ্রিয়ের (এফও)-এর অন্তর্ভুক্ত সাংবাদিক ইউনিয়ন। সাংবাদিকদের চাকরির অধিকার, বেতন, যৌথ দর-কষাকষি ও পেশাগত স্বাধীনতা রক্ষা করে।" } },
          { slug: "cftc", name: "CFTC Journalistes", url: "https://www.cftc.fr/", text: {
            en: "A journalists' union affiliated with the CFTC, a French trade union confederation with Christian social roots. It promotes social dialogue and defends journalists' professional interests.",
            fr: "Syndicat de journalistes affilié à la CFTC, confédération issue du christianisme social. Il favorise le dialogue social et défend les intérêts professionnels des journalistes.",
            bn: "খ্রিস্টীয় সামাজিক ভাবধারার ফরাসি শ্রমিক কনফেডারেশন সিএফটিসি-র অন্তর্ভুক্ত সাংবাদিক ইউনিয়ন। সামাজিক সংলাপ এগিয়ে নেয় এবং সাংবাদিকদের পেশাগত স্বার্থ রক্ষা করে।" } },
          { slug: "sud", name: "SUD Médias", url: "https://sud-culture.org/", text: {
            en: "A trade union for workers in media and communications, in the SUD Culture family. It focuses on social justice, workers' rights, solidarity and better working conditions.",
            fr: "Syndicat des travailleurs des médias et de la communication, dans la famille SUD Culture. Il défend la justice sociale, les droits des salariés, la solidarité et de meilleures conditions de travail.",
            bn: "গণমাধ্যম ও যোগাযোগ খাতের কর্মীদের শ্রমিক ইউনিয়ন, সুদ কালচার পরিবারের অংশ। সামাজিক ন্যায়বিচার, শ্রমিকের অধিকার, সংহতি ও উন্নত কাজের পরিবেশ এর মূল লক্ষ্য।" } },
          { slug: "cfecgc", name: "CFE-CGC Journalistes", url: "https://www.cfecgc.org/", logo: "dark", text: {
            en: "A union for journalists and media professionals in managerial and professional positions. It focuses on career development, employment conditions and the rights of managerial staff.",
            fr: "Syndicat des journalistes et professionnels des médias relevant de l'encadrement. Il s'occupe de l'évolution de carrière, des conditions d'emploi et des droits des cadres.",
            bn: "ব্যবস্থাপক ও পেশাজীবী পদে থাকা সাংবাদিক ও গণমাধ্যমকর্মীদের ইউনিয়ন। পেশাগত উন্নতি, চাকরির শর্ত ও ব্যবস্থাপনা কর্মীদের অধিকার নিয়ে কাজ করে।" } },
        ],
      },
      {
        key: "associations",
        items: [
          { slug: "ape", name: "APE", full: "Association de la Presse Étrangère", url: "https://apepresseetrangere.org/", text: {
            en: "Brings together foreign journalists and correspondents working in France. It organises political meetings, debates and press visits, and helps its members do their work.",
            fr: "Réunit les journalistes et correspondants étrangers en poste en France. Elle organise des rendez-vous politiques, des débats et des visites de presse, et facilite le travail de ses membres.",
            bn: "ফ্রান্সে কর্মরত বিদেশি সাংবাদিক ও সংবাদদাতাদের সংগঠন। রাজনৈতিক সাক্ষাৎ, বিতর্ক ও প্রেস সফরের আয়োজন করে এবং সদস্যদের কাজে সহায়তা দেয়।" } },
          { slug: "app", name: "APP", full: "Association de la Presse Présidentielle", url: "https://www.pressepresidentielle.fr/", logo: "dark", text: {
            en: "Founded in 1928, it represents journalists who cover the French President and the Élysée Palace. It defends access to presidential events, press freedom and independent political reporting.",
            fr: "Fondée en 1928, elle représente les journalistes qui couvrent le président de la République et l'Élysée. Elle défend l'accès aux événements présidentiels, la liberté de la presse et l'indépendance du journalisme politique.",
            bn: "১৯২৮ সালে প্রতিষ্ঠিত; ফরাসি রাষ্ট্রপতি ও এলিজে প্রাসাদের খবর সংগ্রহকারী সাংবাদিকদের সংগঠন। রাষ্ট্রপতির অনুষ্ঠানে প্রবেশাধিকার, সংবাদমাধ্যমের স্বাধীনতা ও স্বাধীন রাজনৈতিক সাংবাদিকতা রক্ষা করে।" } },
          { slug: "apdf", name: "APDF", full: "Association de la Presse Diplomatique Française", url: "https://pressediplo.com/", text: {
            en: "Founded in 1929, it brings together journalists covering international affairs and diplomacy. It eases access to diplomatic sources and organises meetings with French and foreign figures.",
            fr: "Fondée en 1929, elle réunit les journalistes qui suivent l'actualité internationale et la diplomatie. Elle facilite l'accès aux sources diplomatiques et organise des rencontres avec des personnalités françaises et étrangères.",
            bn: "১৯২৯ সালে প্রতিষ্ঠিত; আন্তর্জাতিক বিষয় ও কূটনীতি নিয়ে কাজ করা সাংবাদিকদের সংগঠন। কূটনৈতিক সূত্রে প্রবেশ সহজ করে এবং ফরাসি ও বিদেশি ব্যক্তিত্বদের সঙ্গে সাক্ষাতের আয়োজন করে।" } },
          { slug: "aje", name: "AJE", full: "Association des Journalistes de l'Environnement", url: "https://bsky.app/profile/aje-asso.bsky.social", text: {
            en: "Brings together journalists who specialise in environmental issues. It promotes quality environmental reporting and offers professional exchange and training.",
            fr: "Réunit les journalistes spécialisés dans l'environnement. Elle encourage une information environnementale de qualité et propose des échanges professionnels et des formations.",
            bn: "পরিবেশ বিষয়ে বিশেষজ্ঞ সাংবাদিকদের সংগঠন। মানসম্মত পরিবেশ সাংবাদিকতা উৎসাহিত করে এবং পেশাগত মতবিনিময় ও প্রশিক্ষণের সুযোগ দেয়।" } },
          { slug: "ajef", name: "AJEF", full: "Association des Journalistes Économiques et Financiers", url: "https://ajef.net/", text: {
            en: "An association of economic and financial journalists. It promotes professional standards, eases access to economic information and encourages exchange between journalists and experts.",
            fr: "Association de journalistes économiques et financiers. Elle promeut les bonnes pratiques, facilite l'accès à l'information économique et encourage les échanges entre journalistes et experts.",
            bn: "অর্থনীতি ও আর্থিক খাতের সাংবাদিকদের সংগঠন। পেশাগত মান উন্নয়ন, অর্থনৈতিক তথ্যে সহজ প্রবেশ এবং সাংবাদিক ও বিশেষজ্ঞদের মতবিনিময়ে উৎসাহ দেয়।" } },
          { slug: "mdj", name: "Maison des journalistes", url: "https://www.maisondesjournalistes.org/", text: {
            en: "A refuge in Paris for exiled journalists. It welcomes and supports reporters forced to leave their country because of their work.",
            fr: "Un refuge à Paris pour les journalistes exilés. Elle accueille et accompagne des reporters contraints de quitter leur pays à cause de leur métier.",
            bn: "প্যারিসে নির্বাসিত সাংবাদিকদের আশ্রয়স্থল। পেশার কারণে দেশ ছাড়তে বাধ্য হওয়া সাংবাদিকদের আশ্রয় ও সহায়তা দেয়।" } },
        ],
      },
    ],
  },
  {
    region: "bangladesh",
    groups: [
      {
        items: [
          { slug: "jpc", name: "Jatiya Press Club", url: "https://jatiyapressclub.com/", text: {
            en: "Bangladesh's national press club, founded in Dhaka in 1954. It is a meeting place for journalists and hosts press conferences, seminars and training.",
            fr: "Le club national de la presse du Bangladesh, fondé à Dacca en 1954. Lieu de rencontre des journalistes, il accueille conférences de presse, séminaires et formations.",
            bn: "১৯৫৪ সালে ঢাকায় প্রতিষ্ঠিত বাংলাদেশের জাতীয় প্রেস ক্লাব। সাংবাদিকদের মিলনস্থল; এখানে সংবাদ সম্মেলন, সেমিনার ও প্রশিক্ষণ অনুষ্ঠিত হয়।" } },
          { slug: "bjim", name: "BJIM", full: "Bangladeshi Journalists in International Media", url: "https://www.bjim.org/", text: {
            en: "A non-profit platform founded in 2022 by Bangladeshi journalists who work for international media. It speaks up for press freedom and the safety of journalists.",
            fr: "Une plateforme à but non lucratif fondée en 2022 par des journalistes bangladais travaillant pour des médias internationaux. Elle défend la liberté de la presse et la sécurité des journalistes.",
            bn: "আন্তর্জাতিক গণমাধ্যমে কর্মরত বাংলাদেশি সাংবাদিকদের অলাভজনক প্ল্যাটফর্ম, প্রতিষ্ঠা ২০২২ সালে। সংবাদমাধ্যমের স্বাধীনতা ও সাংবাদিকদের নিরাপত্তার পক্ষে কথা বলে।" } },
          { slug: "dru", name: "Dhaka Reporters Unity", full: "DRU", url: "https://www.dru.com.bd/", text: {
            en: "The professional body of reporters working in Dhaka, founded in 1995. Its members come from newspapers, television, radio, news agencies and online media.",
            fr: "L'organisation professionnelle des reporters de Dacca, fondée en 1995. Ses membres viennent de la presse écrite, de la télévision, de la radio, des agences et des médias en ligne.",
            bn: "ঢাকায় কর্মরত রিপোর্টারদের পেশাজীবী সংগঠন, প্রতিষ্ঠা ১৯৯৫ সালে। সদস্যরা সংবাদপত্র, টেলিভিশন, রেডিও, বার্তা সংস্থা ও অনলাইন গণমাধ্যমে কাজ করেন।" } },
          { slug: "duj", name: "Dhaka Union of Journalists", full: "DUJ", url: "https://dujbd.com/", text: {
            en: "A union of professional journalists in Dhaka, active since 1972. It works for journalists' rights and welfare and for press freedom.",
            fr: "Syndicat de journalistes professionnels de Dacca, actif depuis 1972. Il agit pour les droits et la protection sociale des journalistes et pour la liberté de la presse.",
            bn: "ঢাকার পেশাদার সাংবাদিকদের ইউনিয়ন, ১৯৭২ সাল থেকে সক্রিয়। সাংবাদিকদের অধিকার, কল্যাণ ও সংবাদমাধ্যমের স্বাধীনতার জন্য কাজ করে।" } },
          { slug: "bjc", name: "Broadcast Journalist Center", full: "BJC", url: "https://bjcbd.org/", text: {
            en: "A platform for television and radio journalists. It works on training, welfare, safety and legal support, and on media policy.",
            fr: "Une plateforme pour les journalistes de télévision et de radio. Elle agit pour la formation, l'entraide, la sécurité, le soutien juridique et les politiques des médias.",
            bn: "টেলিভিশন ও রেডিও সাংবাদিকদের সংগঠন। প্রশিক্ষণ, কল্যাণ, নিরাপত্তা, আইনি সহায়তা ও গণমাধ্যম নীতি নিয়ে কাজ করে।" } },
          { slug: "erf", name: "Economic Reporters' Forum", full: "ERF", url: "https://www.erfbd.com/", logo: "dark", text: {
            en: "A forum of economic journalists based in Dhaka, founded in 1993-94. It runs training, awards and discussions with economists and policymakers.",
            fr: "Un forum de journalistes économiques basé à Dacca, fondé en 1993-1994. Il organise des formations, des prix et des échanges avec économistes et décideurs.",
            bn: "ঢাকাভিত্তিক অর্থনৈতিক সাংবাদিকদের ফোরাম, প্রতিষ্ঠা ১৯৯৩-৯৪ সালে। প্রশিক্ষণ, পুরস্কার এবং অর্থনীতিবিদ ও নীতিনির্ধারকদের সঙ্গে আলোচনার আয়োজন করে।" } },
          { slug: "dcab", name: "DCAB", full: "Diplomatic Correspondents Association, Bangladesh", url: "https://www.facebook.com/dcabdhk/", logo: "none", text: {
            en: "A Dhaka-based forum of journalists who cover foreign affairs. Its \"DCAB Talk\" sessions bring together members, diplomats and officials.",
            fr: "Un forum de journalistes de Dacca qui suivent les affaires étrangères. Ses rencontres « DCAB Talk » réunissent membres, diplomates et responsables.",
            bn: "পররাষ্ট্র বিষয়ে কাজ করা ঢাকাভিত্তিক সাংবাদিকদের ফোরাম। এর “ডিক্যাব টক” অনুষ্ঠানে সদস্য, কূটনীতিক ও কর্মকর্তারা অংশ নেন।" } },
          { slug: "mrdi", name: "MRDI", full: "Media Resources Development Initiative", url: "https://mrdibd.org/", text: {
            en: "A media development organisation. It supports quality independent journalism, investigative reporting and access to information through training and research.",
            fr: "Une organisation de développement des médias. Elle soutient un journalisme indépendant de qualité, l'enquête et l'accès à l'information par la formation et la recherche.",
            bn: "গণমাধ্যম উন্নয়ন সংগঠন। প্রশিক্ষণ ও গবেষণার মাধ্যমে মানসম্মত স্বাধীন সাংবাদিকতা, অনুসন্ধানী প্রতিবেদন ও তথ্যের অধিকারকে সহায়তা করে।" } },
        ],
      },
    ],
  },
  {
    region: "global",
    groups: [
      {
        key: "international",
        items: [
          { slug: "rsf", name: "RSF", full: "Reporters Sans Frontières (Reporters Without Borders)", url: "https://rsf.org/", text: {
            en: "An international NGO founded in France in 1985. It defends press freedom, fights censorship, documents violations against journalists and assists those in danger.",
            fr: "ONG internationale fondée en France en 1985. Elle défend la liberté de la presse, combat la censure, recense les atteintes aux journalistes et aide ceux qui sont en danger.",
            bn: "১৯৮৫ সালে ফ্রান্সে প্রতিষ্ঠিত আন্তর্জাতিক এনজিও। সংবাদমাধ্যমের স্বাধীনতা রক্ষা, সেন্সরশিপের বিরোধিতা, সাংবাদিক নির্যাতনের তথ্য সংগ্রহ এবং বিপদগ্রস্ত সাংবাদিকদের সহায়তা করে।" } },
          { slug: "ifj", name: "IFJ", full: "International Federation of Journalists", url: "https://www.ifj.org/", text: {
            en: "A federation of journalists' unions and associations worldwide. It defends labour rights, press freedom, professional journalism and journalists' safety.",
            fr: "Fédération mondiale de syndicats et d'associations de journalistes. Elle défend les droits sociaux, la liberté de la presse, le journalisme professionnel et la sécurité des journalistes.",
            bn: "বিশ্বজুড়ে সাংবাদিক ইউনিয়ন ও সংগঠনের ফেডারেশন। শ্রম অধিকার, সংবাদমাধ্যমের স্বাধীনতা, পেশাদার সাংবাদিকতা ও সাংবাদিকদের নিরাপত্তা রক্ষা করে।" } },
          { slug: "cpj", name: "CPJ", full: "Committee to Protect Journalists", url: "https://cpj.org/", text: {
            en: "An independent organisation founded in 1981 and based in New York. It investigates attacks on journalists, campaigns for imprisoned reporters and provides emergency assistance.",
            fr: "Organisation indépendante fondée en 1981 et basée à New York. Elle enquête sur les attaques contre les journalistes, se mobilise pour les reporters emprisonnés et apporte une aide d'urgence.",
            bn: "১৯৮১ সালে প্রতিষ্ঠিত নিউইয়র্কভিত্তিক স্বাধীন সংগঠন। সাংবাদিকদের ওপর হামলার তদন্ত, কারাবন্দী সাংবাদিকদের মুক্তির দাবি এবং জরুরি সহায়তা দেয়।" } },
          { slug: "ipi", name: "IPI", full: "International Press Institute", url: "https://ipi.media/", text: {
            en: "A global network of editors, journalists and media executives. It defends independent journalism, promotes media pluralism and challenges threats to press freedom.",
            fr: "Réseau mondial de rédacteurs en chef, de journalistes et de dirigeants de médias. Il défend le journalisme indépendant, le pluralisme et la liberté de la presse.",
            bn: "সম্পাদক, সাংবাদিক ও গণমাধ্যম নির্বাহীদের বৈশ্বিক নেটওয়ার্ক। স্বাধীন সাংবাদিকতা, গণমাধ্যমের বহুত্ব ও সংবাদমাধ্যমের স্বাধীনতা রক্ষা করে।" } },
          { slug: "article19", name: "ARTICLE 19", url: "https://www.article19.org/", text: {
            en: "A human rights organisation named after Article 19 of the Universal Declaration of Human Rights. It defends freedom of expression, access to information and independent journalism.",
            fr: "Organisation de défense des droits humains, nommée d'après l'article 19 de la Déclaration universelle des droits de l'homme. Elle défend la liberté d'expression, l'accès à l'information et le journalisme indépendant.",
            bn: "মানবাধিকারের সর্বজনীন ঘোষণাপত্রের ১৯ নম্বর অনুচ্ছেদের নামে গঠিত মানবাধিকার সংগঠন। মতপ্রকাশের স্বাধীনতা, তথ্যের অধিকার ও স্বাধীন সাংবাদিকতা রক্ষা করে।" } },
          { slug: "efj", name: "EFJ", full: "European Federation of Journalists", url: "https://europeanjournalists.org/", text: {
            en: "Represents journalists' unions and associations across Europe. It defends journalists' rights, employment conditions, media freedom and editorial independence.",
            fr: "Représente les syndicats et associations de journalistes en Europe. Elle défend leurs droits, leurs conditions d'emploi, la liberté des médias et l'indépendance éditoriale.",
            bn: "ইউরোপের সাংবাদিক ইউনিয়ন ও সংগঠনগুলোর প্রতিনিধি। সাংবাদিকদের অধিকার, চাকরির শর্ত, গণমাধ্যমের স্বাধীনতা ও সম্পাদকীয় স্বাধীনতা রক্ষা করে।" } },
          { slug: "iwmf", name: "IWMF", full: "International Women's Media Foundation", url: "https://www.iwmf.org/", text: {
            en: "Supports women journalists around the world. It promotes gender equality in the media and provides training, grants and safety assistance.",
            fr: "Soutient les femmes journalistes dans le monde. Elle promeut l'égalité dans les médias et propose formations, bourses et aide à la sécurité.",
            bn: "বিশ্বজুড়ে নারী সাংবাদিকদের সহায়তা করে। গণমাধ্যমে লিঙ্গসমতা এগিয়ে নেয় এবং প্রশিক্ষণ, অনুদান ও নিরাপত্তা সহায়তা দেয়।" } },
          { slug: "fpu", name: "Free Press Unlimited", full: "FPU", url: "https://www.freepressunlimited.org/en", text: {
            en: "Based in the Netherlands, it supports independent journalism, strengthens local media and helps journalists working in difficult or dangerous places.",
            fr: "Basée aux Pays-Bas, elle soutient le journalisme indépendant, renforce les médias locaux et aide les journalistes qui travaillent dans des contextes difficiles ou dangereux.",
            bn: "নেদারল্যান্ডসভিত্তিক সংগঠন। স্বাধীন সাংবাদিকতাকে সহায়তা, স্থানীয় গণমাধ্যমকে শক্তিশালী করা এবং কঠিন বা বিপজ্জনক পরিবেশে কর্মরত সাংবাদিকদের সাহায্য করে।" } },
          { slug: "ims", name: "IMS", full: "International Media Support", url: "https://www.mediasupport.org/", text: {
            en: "A non-profit supporting independent media in countries affected by conflict, instability and democratic challenges. It works on media development, safety and freedom of expression.",
            fr: "Organisation à but non lucratif qui soutient les médias indépendants dans les pays touchés par les conflits, l'instabilité ou les reculs démocratiques.",
            bn: "সংঘাত, অস্থিরতা ও গণতান্ত্রিক সংকটে থাকা দেশে স্বাধীন গণমাধ্যমকে সহায়তাকারী অলাভজনক সংগঠন। গণমাধ্যম উন্নয়ন, নিরাপত্তা ও মতপ্রকাশের স্বাধীনতা নিয়ে কাজ করে।" } },
          { slug: "insi", name: "INSI", full: "International News Safety Institute", url: "https://newssafety.org/", text: {
            en: "Dedicated to the safety of journalists and media workers. It provides training, guidance and resources for dangerous assignments.",
            fr: "Se consacre à la sécurité des journalistes et des professionnels des médias. Il propose formations, conseils et ressources pour les missions dangereuses.",
            bn: "সাংবাদিক ও গণমাধ্যমকর্মীদের নিরাপত্তায় নিবেদিত। বিপজ্জনক কাজের জন্য প্রশিক্ষণ, নির্দেশনা ও তথ্যসামগ্রী দেয়।" } },
          { slug: "ecpmf", name: "ECPMF", full: "European Centre for Press and Media Freedom", url: "https://www.ecpmf.eu/", text: {
            en: "Monitors threats to media freedom in Europe and supports journalists facing intimidation, legal harassment or other pressure.",
            fr: "Surveille les menaces contre la liberté des médias en Europe et soutient les journalistes confrontés à l'intimidation, au harcèlement judiciaire ou à d'autres pressions.",
            bn: "ইউরোপে গণমাধ্যমের স্বাধীনতার ওপর হুমকি পর্যবেক্ষণ করে এবং ভয়ভীতি, আইনি হয়রানি বা অন্য চাপের মুখে থাকা সাংবাদিকদের সহায়তা দেয়।" } },
          { slug: "rory", name: "Rory Peck Trust", url: "https://rorypecktrust.org/", logo: "dark", text: {
            en: "Supports freelance journalists and their families worldwide with financial assistance, safety training and emergency support.",
            fr: "Soutient les journalistes indépendants et leurs familles dans le monde : aide financière, formation à la sécurité et assistance d'urgence.",
            bn: "বিশ্বজুড়ে ফ্রিল্যান্স সাংবাদিক ও তাঁদের পরিবারকে আর্থিক সহায়তা, নিরাপত্তা প্রশিক্ষণ ও জরুরি সহায়তা দেয়।" } },
          { slug: "pen", name: "PEN International", url: "https://www.pen-international.org/", text: {
            en: "A worldwide association of writers and journalists. It promotes freedom of expression and campaigns against censorship and the persecution of writers.",
            fr: "Association mondiale d'écrivains et de journalistes. Elle promeut la liberté d'expression et se bat contre la censure et la persécution des auteurs.",
            bn: "লেখক ও সাংবাদিকদের বিশ্বব্যাপী সংগঠন। মতপ্রকাশের স্বাধীনতা এগিয়ে নেয় এবং সেন্সরশিপ ও লেখকদের ওপর নিপীড়নের বিরুদ্ধে কাজ করে।" } },
          { slug: "freedomhouse", name: "Freedom House", url: "https://freedomhouse.org/", text: {
            en: "Monitors democracy, political rights and civil liberties. It publishes research on freedom of expression, internet freedom and press freedom.",
            fr: "Observe la démocratie, les droits politiques et les libertés civiles. L'organisation publie des études sur la liberté d'expression, d'Internet et de la presse.",
            bn: "গণতন্ত্র, রাজনৈতিক অধিকার ও নাগরিক স্বাধীনতা পর্যবেক্ষণ করে। মতপ্রকাশ, ইন্টারনেট ও সংবাদমাধ্যমের স্বাধীনতা নিয়ে গবেষণা প্রকাশ করে।" } },
          { slug: "unesco", name: "UNESCO", url: "https://www.unesco.org/en/safety-journalists", text: {
            en: "The United Nations agency that promotes press freedom, journalists' safety and access to information. It leads the International Day to End Impunity for Crimes against Journalists.",
            fr: "L'agence des Nations unies qui promeut la liberté de la presse, la sécurité des journalistes et l'accès à l'information. Elle coordonne la Journée internationale contre l'impunité des crimes commis contre les journalistes.",
            bn: "জাতিসংঘের সংস্থা, যা সংবাদমাধ্যমের স্বাধীনতা, সাংবাদিকদের নিরাপত্তা ও তথ্যের অধিকার এগিয়ে নেয়। সাংবাদিকদের বিরুদ্ধে অপরাধে দায়মুক্তি অবসানের আন্তর্জাতিক দিবস সমন্বয় করে।" } },
        ],
      },
      {
        key: "regional",
        items: [
          { slug: "taef", name: "TAEF", full: "The African Editors Forum", logo: "none", text: {
            en: "A continental network of senior editors and media leaders. It promotes media freedom, professional journalism and editorial independence across Africa.",
            fr: "Réseau continental de rédacteurs en chef et de responsables de médias. Il promeut la liberté des médias, le journalisme professionnel et l'indépendance éditoriale en Afrique.",
            bn: "জ্যেষ্ঠ সম্পাদক ও গণমাধ্যম নেতাদের মহাদেশীয় নেটওয়ার্ক। আফ্রিকাজুড়ে গণমাধ্যমের স্বাধীনতা, পেশাদার সাংবাদিকতা ও সম্পাদকীয় স্বাধীনতা এগিয়ে নেয়।" } },
          { slug: "iapa", name: "IAPA", full: "Inter American Press Association", url: "https://en.sipiapa.org/", text: {
            en: "Represents newspapers and media outlets across the Americas. It monitors press freedom violations and defends journalists' rights and freedom of expression.",
            fr: "Représente les journaux et les médias des Amériques. Elle surveille les atteintes à la liberté de la presse et défend les droits des journalistes et la liberté d'expression.",
            bn: "আমেরিকা মহাদেশের সংবাদপত্র ও গণমাধ্যমের প্রতিনিধি। সংবাদমাধ্যমের স্বাধীনতা লঙ্ঘন পর্যবেক্ষণ করে এবং সাংবাদিকদের অধিকার ও মতপ্রকাশের স্বাধীনতা রক্ষা করে।" } },
          { slug: "abu", name: "ABU", full: "Asia-Pacific Broadcasting Union", url: "https://www.abu.org.my/", text: {
            en: "A professional association of broadcasters across the Asia-Pacific region. It promotes cooperation, professional development and the exchange of content and expertise.",
            fr: "Association professionnelle des diffuseurs de la région Asie-Pacifique. Elle encourage la coopération, la formation et l'échange de contenus et de savoir-faire.",
            bn: "এশিয়া-প্রশান্ত মহাসাগরীয় অঞ্চলের সম্প্রচারকদের পেশাজীবী সংগঠন। সহযোগিতা, পেশাগত উন্নয়ন এবং অনুষ্ঠান ও দক্ষতা বিনিময়ে উৎসাহ দেয়।" } },
          { slug: "seemo", name: "SEEMO", full: "South East Europe Media Organisation", url: "https://seemo.org/", text: {
            en: "Supports media freedom and journalists in South-East Europe. It monitors threats against journalists and speaks up for independent media.",
            fr: "Soutient la liberté des médias et les journalistes en Europe du Sud-Est. Elle recense les menaces contre les journalistes et défend les médias indépendants.",
            bn: "দক্ষিণ-পূর্ব ইউরোপে গণমাধ্যমের স্বাধীনতা ও সাংবাদিকদের সহায়তা করে। সাংবাদিকদের ওপর হুমকি পর্যবেক্ষণ করে এবং স্বাধীন গণমাধ্যমের পক্ষে কাজ করে।" } },
        ],
      },
    ],
  },
];
