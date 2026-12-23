import type { MarkdownInstance } from 'astro';

interface StudyFrontmatter {
  title: string;
  slug: string;
  year?: number;
  description: string;
  descriptionEn: string;
  cover: string;
  coverAlt: string;
  coverAltEn: string;
}

export const studies = Object.values(import.meta.glob<MarkdownInstance<StudyFrontmatter>>(
  '../content/studies/*.md', { eager: true },
));
