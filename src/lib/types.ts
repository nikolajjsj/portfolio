export type ProjectStatus =
  | "released"
  | "beta"
  | "in-development"
  | "discontinued";

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  released: "Released",
  beta: "Beta",
  "in-development": "In development",
  discontinued: "Discontinued",
};

export type ProjectFrontmatter = {
  /**
   * The title of the project
   */
  title: string;

  /**
   * The description of the project
   */
  description: string;

  /**
   * The tags of the project
   * (eg. ["JavaScript", "React", "Node.js"])
   */
  tags?: string[];

  /**
   * The GitHub URL of the project
   */
  githubUrl?: string;

  /**
   * The live URL of the project
   */
  liveUrl?: string;

  /**
   * Whether the project is a draft
   */
  draft?: boolean;

  /**
   * Whether the project should be featured on the homepage
   */
  featured?: boolean;

  /**
   * Lifecycle status; discontinued projects are listed under the archive
   */
  status?: ProjectStatus;

  /**
   * The date the project was created or started in W3C format
   * (this will determine the sort order of the projects)
   */
  datetime: string;

  /**
   * The URL of the project on the website
   * (eg. https://zaggonaut.dev/projects/my-project)
   */
  slug: string;

  /**
   * Overrides where the project lives, for an app that needs its own
   * top-level URL rather than /projects/<slug>
   * (eg. "/health-sync")
   */
  url?: string;

  /**
   * The social card image for the page, relative to the site root
   * (eg. "assets/feedify-og-image.png"). Must be landscape; falls back to
   * GLOBAL.defaultOgImage when unset.
   */
  ogImage?: string;
};

export type ArticleFrontmatter = {
  /**
   * The title of the article
   */
  title: string;

  /**
   * THe summary description of the article
   */
  description: string;

  /**
   * The tags of the article
   * (eg. ["JavaScript", "React", "Node.js"])
   */
  tags?: string[];

  /**
   * The estimated time to read the article in minutes
   */
  time: number;

  /**
   * Whether the project is a draft
   */
  draft?: boolean;

  /**
   * Whether the article should be featured on the homepage
   */
  featured: boolean;

  /**
   * The datetime the article was published in W3C format
   */
  datetime: string;

  /**
   * The URL of the article on the website
   * (eg. https://zaggonaut.dev/blog/my-article)
   */
  slug: string;

  /**
   * The social card image for the page, relative to the site root
   * (eg. "assets/feedify-og-image.png"). Must be landscape; falls back to
   * GLOBAL.defaultOgImage when unset.
   */
  ogImage?: string;
};
