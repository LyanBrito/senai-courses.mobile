import { SQLiteDatabase } from "expo-sqlite";

export const SEED_COURSES = [
    // FRONT-END
    {
        title: "React do Zero ao Avançado",
        subtitle: "Crie SPAs modernas com hooks, context e performance",
        area: "fe", nivel: "Iniciante", duracao: "80h",
        professor: "Carlos Menezes", rating: 4.8, ratingCount: 1200,
        descricao: "Aprenda a construir interfaces reativas com React, dominando componentes, estado, efeitos colaterais e roteamento. Projeto final: e-commerce completo.",
    },
    {
        title: "Vue.js 3 na Prática",
        subtitle: "Composition API e Pinia para aplicações escaláveis",
        area: "fe", nivel: "Intermediário", duracao: "60h",
        professor: "Ana Lucia Ferreira", rating: 4.7, ratingCount: 840,
        descricao: "Explore o ecossistema Vue 3 com Composition API, gerenciamento de estado com Pinia e integração com APIs REST.",
    },
    {
        title: "TypeScript & Next.js",
        subtitle: "Full-stack com SSR, SSG e deploy na Vercel",
        area: "fe", nivel: "Avançado", duracao: "100h",
        professor: "Rafael Souza", rating: 4.9, ratingCount: 2100,
        descricao: "Combine TypeScript com Next.js para criar aplicações full-stack com renderização server-side, rotas de API e otimização de performance.",
    },
    // BACK-END
    {
        title: "Node.js & Express",
        subtitle: "APIs RESTful robustas com autenticação JWT",
        area: "be", nivel: "Intermediário", duracao: "70h",
        professor: "Juliana Castro", rating: 4.6, ratingCount: 980,
        descricao: "Desenvolva APIs profissionais com Node.js, Express, middlewares, autenticação com JWT e integração com bancos de dados.",
    },
    {
        title: "Python com FastAPI",
        subtitle: "Microserviços modernos com tipagem e documentação",
        area: "be", nivel: "Intermediário", duracao: "65h",
        professor: "Marcos Oliveira", rating: 4.8, ratingCount: 1500,
        descricao: "Crie APIs de alta performance com FastAPI, aproveitando tipagem do Python, documentação automática com Swagger e deploy em containers.",
    },
    {
        title: "Java Spring Boot",
        subtitle: "Microsserviços enterprise com Spring ecosystem",
        area: "be", nivel: "Avançado", duracao: "120h",
        professor: "Fernanda Lima", rating: 4.7, ratingCount: 760,
        descricao: "Domine o ecossistema Spring para construir aplicações enterprise escaláveis com injeção de dependência, segurança e testes automatizados.",
    },
    // BANCO DE DADOS
    {
        title: "PostgreSQL Avançado",
        subtitle: "Performance, indexação e queries complexas",
        area: "db", nivel: "Avançado", duracao: "55h",
        professor: "Diego Ramos", rating: 4.5, ratingCount: 620,
        descricao: "Explore recursos avançados do PostgreSQL incluindo otimização de queries, particionamento, full-text search e extensões.",
    },
    {
        title: "MongoDB & Mongoose",
        subtitle: "NoSQL para aplicações modernas e escaláveis",
        area: "db", nivel: "Iniciante", duracao: "45h",
        professor: "Camila Torres", rating: 4.6, ratingCount: 890,
        descricao: "Aprenda modelagem de dados em MongoDB, desde estruturas básicas até agregações complexas e integração com aplicações Node.js.",
    },
    {
        title: "Redis & Cache Strategies",
        subtitle: "Alta performance com cache distribuído",
        area: "db", nivel: "Intermediário", duracao: "40h",
        professor: "Lucas Pinheiro", rating: 4.7, ratingCount: 450,
        descricao: "Implemente estratégias de cache com Redis para melhorar a performance de aplicações, incluindo pub/sub e filas de tarefas.",
    },
    // UI/UX
    {
        title: "Figma para Devs",
        subtitle: "Design systems e handoff perfeito",
        area: "ui", nivel: "Iniciante", duracao: "50h",
        professor: "Beatriz Moreira", rating: 4.9, ratingCount: 1800,
        descricao: "Aprenda Figma do ponto de vista do desenvolvedor: entender layouts, extrair estilos e trabalhar com design systems colaborativos.",
    },
    {
        title: "UX Research & Testes",
        subtitle: "Metodologias para validar produtos digitais",
        area: "ui", nivel: "Intermediário", duracao: "60h",
        professor: "Thiago Alves", rating: 4.6, ratingCount: 530,
        descricao: "Aplique metodologias de pesquisa com usuários, testes de usabilidade, personas e jornadas para criar produtos centrados no usuário.",
    },
    {
        title: "Design System na Prática",
        subtitle: "Construa componentes escaláveis e reutilizáveis",
        area: "ui", nivel: "Avançado", duracao: "75h",
        professor: "Larissa Santos", rating: 4.8, ratingCount: 720,
        descricao: "Crie e mantenha design systems robustos com Storybook, tokens de design e documentação técnica para equipes de produto.",
    },
    // SCRUM
    {
        title: "Scrum Master Completo",
        subtitle: "Certificação e facilitação de times ágeis",
        area: "sc", nivel: "Iniciante", duracao: "40h",
        professor: "Roberto Nunes", rating: 4.7, ratingCount: 1100,
        descricao: "Prepare-se para a certificação Scrum Master, entendendo cerimônias, artefatos, papéis e como facilitar times de alta performance.",
    },
    {
        title: "Kanban & Lean Thinking",
        subtitle: "Fluxo contínuo e eliminação de desperdícios",
        area: "sc", nivel: "Intermediário", duracao: "35h",
        professor: "Priscila Gomes", rating: 4.5, ratingCount: 380,
        descricao: "Implemente Kanban em times de desenvolvimento, mapeie fluxos de valor e aplique métricas como lead time e throughput.",
    },
    {
        title: "Product Owner na Era Digital",
        subtitle: "Backlog, priorização e visão de produto",
        area: "sc", nivel: "Intermediário", duracao: "50h",
        professor: "Eduardo Costa", rating: 4.8, ratingCount: 670,
        descricao: "Domine as responsabilidades do PO: criação de backlog, refinamento, critérios de aceitação e comunicação com stakeholders.",
    },
    // DEVOPS
    {
        title: "Docker & Kubernetes",
        subtitle: "Containers e orquestração em produção",
        area: "dv", nivel: "Intermediário", duracao: "80h",
        professor: "Vinicius Martins", rating: 4.9, ratingCount: 1600,
        descricao: "Containerize aplicações com Docker e orquestre com Kubernetes. Deploy em ambientes de produção com CI/CD e monitoramento.",
    },
    {
        title: "AWS para Devs",
        subtitle: "Nuvem Amazon na prática com arquitetura cloud",
        area: "dv", nivel: "Iniciante", duracao: "90h",
        professor: "Amanda Rocha", rating: 4.7, ratingCount: 940,
        descricao: "Explore os principais serviços AWS: EC2, S3, RDS, Lambda e IAM. Construa arquiteturas cloud com foco em custo e performance.",
    },
    {
        title: "CI/CD com GitHub Actions",
        subtitle: "Pipelines de deploy automatizado e seguro",
        area: "dv", nivel: "Avançado", duracao: "45h",
        professor: "Henrique Dias", rating: 4.6, ratingCount: 520,
        descricao: "Configure pipelines de integração e entrega contínua com GitHub Actions. Automação de testes, build e deploy para diferentes ambientes.",
    },
];

export async function seedDatabase(db: SQLiteDatabase): Promise<void> {
    const existing = await db.getFirstAsync<{ count: number }>(
        "SELECT COUNT(*) as count FROM courses"
    );
    if (existing && existing.count > 0) return;

    for (const course of SEED_COURSES) {
        await db.runAsync(
            `INSERT INTO courses (title,subtitle,area,nivel,duracao,professor,rating,ratingCount,descricao,ativa)
       VALUES (?,?,?,?,?,?,?,?,?,1)`,
            [course.title, course.subtitle, course.area, course.nivel,
                course.duracao, course.professor, course.rating,
                course.ratingCount, course.descricao]
        );
    }
}