/** News topics: the choices in the admin and the filters on the news page. Labels are in messages/*.json under news.topics. */
export const newsTopics = ["association", "freedom", "training", "profession", "community"] as const;
export type NewsTopic = (typeof newsTopics)[number];
