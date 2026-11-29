export type Tech =
    | 'html' | 'css' | 'javascript' | 'scss' | 'typescript'
    | 'php' | 'sql' | 'python' | 'java' | 'vue' | 'react'
    | 'laravel' | 'spring-boot' | 'bootstrap' | 'linux'
    | 'docker' | 'git' | 'gamemaker'

export interface Skill {
    name: string
    file: string
    tech: Tech
    src: string
}

const list: Omit<Skill, 'src'>[] = [
    { name: 'HTML', file: 'html.svg', tech: 'html' },
    { name: 'CSS', file: 'css.svg', tech: 'css' },
    { name: 'JavaScript', file: 'js.svg', tech: 'javascript' },
    { name: 'Scss', file: 'scss.svg', tech: 'scss' },
    { name: 'TypeScript', file: 'typescript.svg', tech: 'typescript' },
    { name: 'PHP', file: 'php.svg', tech: 'php' },
    { name: 'SQL', file: 'sql.svg', tech: 'sql' },
    { name: 'Python', file: 'python.svg', tech: 'python' },
    { name: 'Java', file: 'java.svg', tech: 'java' },
    { name: 'Vue', file: 'vue.svg', tech: 'vue' },
    { name: 'React', file: 'react.svg', tech: 'react' },
    { name: 'Laravel', file: 'laravel.svg', tech: 'laravel' },
    { name: 'Spring Boot', file: 'spring-boot.svg', tech: 'spring-boot' },
    { name: 'Bootstrap', file: 'bootstrap.svg', tech: 'bootstrap' },
    { name: 'Linux', file: 'linux.svg', tech: 'linux' },
    { name: 'Docker', file: 'docker.svg', tech: 'docker' },
    { name: 'Git', file: 'git.svg', tech: 'git' },
    { name: 'Game Maker', file: 'game-maker.svg', tech: 'gamemaker' },
]

export const skills: Skill[] = list.map((skill) => ({
    ...skill,
    src: new URL(`../assets/images/skill/${skill.file}`, import.meta.url).href,
}))