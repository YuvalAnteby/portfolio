export const personalInfo = {
    "name": "Yuval Anteby",
    "email": "yuvalanteby.dev@gmail.com",
    "profileImageAlt": "Yuval Anteby",
    "SubHeader": `Full-Stack Developer at Rafael`
};

export const techStack = ['TypeScript', 'NestJS', 'React', 'PostgreSQL', 'Docker', 'AWS'];

export const experience = [
    {
        company: 'Rafael Advanced Defense Systems',
        role: 'Full-Stack Developer',
        type: 'Part-time',
        period: 'Aug 2025 – Present',
        summary: 'Building internal web applications and backend services that replace manual workflows, working end to end: from requirements and schema design to implementation, testing, deployment and maintenance. Onboarding and mentoring new student developers on the codebases and team practices.',
        stack: ['NestJS', 'React', 'PostgreSQL', 'MySQL', 'Docker', 'AWS'],
    },
    {
        company: 'Bar-Ilan University',
        role: 'BSc Computer Science',
        type: 'Atidim Excellence Program',
        period: '2024 – Aug 2027 (Expected)',
        stack: [],
    },
];

const icon = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`;
const repoSearch = (query) => `https://github.com/YuvalAnteby?tab=repositories&q=${query}`;

export const extendedStack = [
    {
        name: 'Languages',
        stack: [
            {name: 'TypeScript', icon: icon('typescript/typescript-original.svg'), url: repoSearch('typescript')},
            {name: 'JavaScript', icon: icon('javascript/javascript-original.svg'), url: repoSearch('javascript')},
            {name: 'Python', icon: icon('python/python-original.svg'), url: repoSearch('python')},
            {name: 'Go', icon: icon('go/go-original.svg'), url: repoSearch('go')},
            {name: 'Java', icon: icon('java/java-original.svg'), url: repoSearch('java')},
        ]
    },
    {
        name: 'Backend',
        stack: [
            {name: 'NestJS', icon: icon('nestjs/nestjs-original.svg'), url: repoSearch('nestjs')},
            {name: 'Node.js', icon: icon('nodejs/nodejs-original-wordmark.svg'), url: repoSearch('nodejs')},
            {name: 'ExpressJS', icon: icon('express/express-original.svg'), url: repoSearch('express')},
            {name: 'FastAPI', icon: icon('fastapi/fastapi-original.svg'), url: repoSearch('fastapi')},
        ]
    },
    {
        name: 'Frontend',
        stack: [
            {name: 'React', icon: icon('react/react-original.svg'), url: repoSearch('react')},
            {name: 'Tailwind CSS', icon: icon('tailwindcss/tailwindcss-original.svg'), url: repoSearch('tailwind')},
        ]
    },
    {
        name: 'Databases',
        stack: [
            {name: 'PostgreSQL', icon: icon('postgresql/postgresql-original.svg'), url: repoSearch('postgres')},
            {name: 'MySQL', icon: icon('mysql/mysql-original.svg'), url: repoSearch('mysql')},
            {name: 'MongoDB', icon: icon('mongodb/mongodb-original.svg'), url: repoSearch('mongodb')},
        ]
    },
    {
        name: 'Cloud & DevOps',
        stack: [
            {name: 'AWS', icon: icon('amazonwebservices/amazonwebservices-original.svg'), url: null},
            {name: 'Azure', icon: icon('azure/azure-original.svg'), url: repoSearch('azure')},
            {name: 'Terraform', icon: icon('terraform/terraform-original.svg'), url: repoSearch('terraform')},
            {name: 'Docker', icon: icon('docker/docker-original.svg'), url: repoSearch('docker')},
            {name: 'NGINX', icon: icon('nginx/nginx-original.svg'), url: null},
            {name: 'GitHub Actions', icon: icon('githubactions/githubactions-original.svg'), url: repoSearch('ci-cd')},
        ]
    },
    {
        name: 'Testing',
        stack: [
            {name: 'Jest', icon: icon('jest/jest-plain.svg'), url: repoSearch('jest')},
            {name: 'Vitest', icon: icon('vitest/vitest-original.svg'), url: repoSearch('vitest')},
        ]
    },
    {
        name: 'Tools',
        stack: [
            {name: 'Git', icon: icon('git/git-original.svg'), url: 'https://github.com/YuvalAnteby'},
            {name: 'Linux', icon: icon('linux/linux-original.svg'), url: null},
        ]
    }
];
