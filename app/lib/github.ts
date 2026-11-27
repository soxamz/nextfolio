import { githubUsername } from "./config";

interface Project {
  title: string;
  year: number;
  description: string;
  url: string;
  stars: number;
}

interface GitHubRepository {
  name: string;
  created_at: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
}

export async function fetchGitHubProjects(
  maxRepos: number = 10,
): Promise<Project[]> {
  const username = githubUsername.trim();
  if (!username) return [];

  try {
    // Fetch all repositories for the user
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100`,
      {
        headers: {
          Accept: "application/vnd.github.v3+json",
        },
        next: { revalidate: 3600 }, // Revalidate data every hour
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!response.ok) {
      throw new Error(
        `GitHub API request failed with status ${response.status}`,
      );
    }

    const repos: GitHubRepository[] = await response.json();

    // Convert GitHub repos to our Project format
    return (
      repos
        .filter((repo) => !repo.fork && !repo.archived)
        .map((repo) => ({
          title: repo.name,
          year: new Date(repo.created_at).getFullYear(),
          description: repo.description || "No description available",
          url: repo.html_url,
          stars: repo.stargazers_count,
        }))
        // Sort by stars (descending)
        .sort((a: Project, b: Project) => (b.stars || 0) - (a.stars || 0))
        // Limit to maxRepos
        .slice(0, maxRepos)
    );
  } catch (error) {
    console.error("Error fetching GitHub projects:", error);
    return []; // Return empty array in case of error
  }
}
