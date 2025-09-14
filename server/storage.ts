import { type User, type InsertUser, type Registration, type InsertRegistration, type News, type InsertNews, type Partner, type InsertPartner } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createRegistration(registration: InsertRegistration): Promise<Registration>;
  getRegistrations(): Promise<Registration[]>;
  getRegistration(id: string): Promise<Registration | undefined>;
  
  getNews(): Promise<News[]>;
  getNewsItem(id: string): Promise<News | undefined>;
  createNews(news: InsertNews): Promise<News>;
  
  getPartners(): Promise<Partner[]>;
  getFeaturedPartners(): Promise<Partner[]>;
  createPartner(partner: InsertPartner): Promise<Partner>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private registrations: Map<string, Registration>;
  private news: Map<string, News>;
  private partners: Map<string, Partner>;

  constructor() {
    this.users = new Map();
    this.registrations = new Map();
    this.news = new Map();
    this.partners = new Map();
    
    // Initialize with sample data
    this.initializeData();
  }

  private initializeData() {
    // Sample news items
    const sampleNews: News[] = [
      {
        id: randomUUID(),
        title: "MOAI 2026 Registration Now Open",
        titleAr: "التسجيل في المغرب أولمبياد الذكاء الاصطناعي 2026 مفتوح الآن",
        titleFr: "Les inscriptions MOAI 2026 sont maintenant ouvertes",
        content: "Registration is now open for Morocco's first AI Olympiad. Students from across the Kingdom can now apply to participate in this historic competition.",
        contentAr: "التسجيل مفتوح الآن لأول أولمبياد للذكاء الاصطناعي في المغرب. يمكن للطلاب من جميع أنحاء المملكة التقدم للمشاركة في هذه المسابقة التاريخية.",
        contentFr: "Les inscriptions sont maintenant ouvertes pour la première Olympiade d'IA du Maroc. Les étudiants de tout le Royaume peuvent maintenant postuler pour participer à cette compétition historique.",
        excerpt: "Registration is now open for Morocco's first AI Olympiad.",
        excerptAr: "التسجيل مفتوح الآن لأول أولمبياد للذكاء الاصطناعي في المغرب.",
        excerptFr: "Les inscriptions sont ouvertes pour la première Olympiade d'IA du Maroc.",
        imageUrl: "https://images.unsplash.com/photo-1555255707-c07966088b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        published: 1,
        createdAt: new Date("2026-03-01"),
      },
      {
        id: randomUUID(),
        title: "Partnership with Leading Universities",
        titleAr: "شراكة مع الجامعات الرائدة",
        titleFr: "Partenariat avec les universités de premier plan",
        content: "MOAI announces strategic partnerships with Mohammed V University, Al Akhawayn University, and other leading institutions to support AI education in Morocco.",
        contentAr: "يعلن المغرب أولمبياد الذكاء الاصطناعي عن شراكات استراتيجية مع جامعة محمد الخامس وجامعة الأخوين ومؤسسات رائدة أخرى لدعم تعليم الذكاء الاصطناعي في المغرب.",
        contentFr: "MOAI annonce des partenariats stratégiques avec l'Université Mohammed V, l'Université Al Akhawayn et d'autres institutions de premier plan pour soutenir l'éducation en IA au Maroc.",
        excerpt: "Strategic partnerships with leading Moroccan universities announced.",
        excerptAr: "إعلان شراكات استراتيجية مع الجامعات المغربية الرائدة.",
        excerptFr: "Partenariats stratégiques avec les universités marocaines de premier plan annoncés.",
        imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        published: 1,
        createdAt: new Date("2026-02-15"),
      },
      {
        id: randomUUID(),
        title: "AI Education Initiative Launched",
        titleAr: "إطلاق مبادرة تعليم الذكاء الاصطناعي",
        titleFr: "Initiative d'éducation en IA lancée",
        content: "MOAI announces a comprehensive AI education initiative in partnership with the Ministry of Education, designed to prepare students across Morocco for the future of artificial intelligence.",
        contentAr: "يعلن المغرب أولمبياد الذكاء الاصطناعي عن مبادرة شاملة لتعليم الذكاء الاصطناعي بالشراكة مع وزارة التربية الوطنية، مصممة لإعداد الطلاب في جميع أنحاء المغرب لمستقبل الذكاء الاصطناعي.",
        contentFr: "MOAI annonce une initiative complète d'éducation en IA en partenariat avec le Ministère de l'Éducation, conçue pour préparer les étudiants à travers le Maroc pour l'avenir de l'intelligence artificielle.",
        excerpt: "Comprehensive AI education initiative launched nationwide.",
        excerptAr: "إطلاق مبادرة شاملة لتعليم الذكاء الاصطناعي على الصعيد الوطني.",
        excerptFr: "Initiative complète d'éducation en IA lancée à l'échelle nationale.",
        imageUrl: "https://images.unsplash.com/photo-1518186233392-c232efbf2373?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        published: 1,
        createdAt: new Date("2026-02-01"),
      },
    ];

    sampleNews.forEach(item => this.news.set(item.id, item));

    // Sample partners
    const samplePartners: Partner[] = [
      { id: randomUUID(), name: "Mohammed V University", type: "university", featured: 1, logoUrl: "", website: "http://www.um5.ac.ma/" },
      { id: randomUUID(), name: "Al Akhawayn University", type: "university", featured: 1, logoUrl: "", website: "https://www.aui.ma/" },
      { id: randomUUID(), name: "ENSIAS", type: "university", featured: 1, logoUrl: "", website: "http://ensias.um5.ac.ma/" },
      { id: randomUUID(), name: "INPT", type: "university", featured: 1, logoUrl: "", website: "https://www.inpt.ac.ma/" },
      { id: randomUUID(), name: "Ministry of Education", type: "government", featured: 1, logoUrl: "", website: "" },

    ];

    samplePartners.forEach(partner => this.partners.set(partner.id, partner));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createRegistration(insertRegistration: InsertRegistration): Promise<Registration> {
    const id = randomUUID();
    const registration: Registration = { 
      ...insertRegistration, 
      id, 
      createdAt: new Date() 
    };
    this.registrations.set(id, registration);
    return registration;
  }

  async getRegistrations(): Promise<Registration[]> {
    return Array.from(this.registrations.values());
  }

  async getRegistration(id: string): Promise<Registration | undefined> {
    return this.registrations.get(id);
  }

  async getNews(): Promise<News[]> {
    return Array.from(this.news.values())
      .filter(item => item.published === 1)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getNewsItem(id: string): Promise<News | undefined> {
    return this.news.get(id);
  }

  async createNews(insertNews: InsertNews): Promise<News> {
    const id = randomUUID();
    const newsItem: News = { 
      ...insertNews, 
      id, 
      createdAt: new Date(),
      titleAr: insertNews.titleAr || null,
      titleFr: insertNews.titleFr || null,
      contentAr: insertNews.contentAr || null,
      contentFr: insertNews.contentFr || null,
      excerptAr: insertNews.excerptAr || null,
      excerptFr: insertNews.excerptFr || null,
      imageUrl: insertNews.imageUrl || null,
      published: insertNews.published || 1
    };
    this.news.set(id, newsItem);
    return newsItem;
  }

  async getPartners(): Promise<Partner[]> {
    return Array.from(this.partners.values());
  }

  async getFeaturedPartners(): Promise<Partner[]> {
    return Array.from(this.partners.values()).filter(partner => partner.featured === 1);
  }

  async createPartner(insertPartner: InsertPartner): Promise<Partner> {
    const id = randomUUID();
    const partner: Partner = { 
      ...insertPartner, 
      id,
      logoUrl: insertPartner.logoUrl || null,
      website: insertPartner.website || null,
      featured: insertPartner.featured || 0
    };
    this.partners.set(id, partner);
    return partner;
  }
}

import { isUsingDatabase } from './db';
import { DatabaseStorage } from './storage-db';

// Use database storage if DATABASE_URL is configured, otherwise use in-memory storage
export const storage: IStorage = isUsingDatabase ? new DatabaseStorage() : new MemStorage();
