import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const contentDir = path.join(process.cwd(), "content");

export type Intro = {
  name: string;
  shortName: string;
  tagline: string;
  heroStrings: string[];
  linkedin: string;
  body: string;
};

export type Experience = {
  order: number;
  label: string;
  company?: string;
  body: string;
};

export type Project = {
  order: number;
  name: string;
  url: string;
};

export type Skill = {
  name: string;
  level: number;
};

export type SkillCategory = {
  name: string;
  items: Skill[];
};

export type SkillGroup = {
  order: number;
  title: string;
  /** A flat list of skills... */
  items?: Skill[];
  /** ...or skills split into named categories (used by the developer group). */
  categories?: SkillCategory[];
};

/** Read every .md file in a content subdirectory, parsed with frontmatter. */
function readCollection(dir: string) {
  const full = path.join(contentDir, dir);
  return fs
    .readdirSync(full)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(full, file), "utf8");
      const { data, content } = matter(raw);
      return { data, body: content.trim() };
    });
}

export function getIntro(): Intro {
  const raw = fs.readFileSync(path.join(contentDir, "intro.md"), "utf8");
  const { data, content } = matter(raw);
  return { ...(data as Omit<Intro, "body">), body: content.trim() };
}

export function getExperience(): Experience[] {
  return readCollection("experience")
    .map(({ data, body }) => ({ ...(data as Omit<Experience, "body">), body }))
    .sort((a, b) => a.order - b.order);
}

export function getProjects(): Project[] {
  return readCollection("projects")
    .map(({ data }) => data as Project)
    .sort((a, b) => a.order - b.order);
}

export function getSkills(): SkillGroup[] {
  return readCollection("skills")
    .map(({ data }) => data as SkillGroup)
    .sort((a, b) => a.order - b.order);
}
