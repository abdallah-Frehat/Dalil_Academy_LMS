import { environment } from '../../environments/environment';

// The API stores relative paths such as /images/Courses/x.png
export function imageUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const cleaned = url.trim().replaceAll('\\', '/');
  if (/^https?:\/\//i.test(cleaned)) return cleaned;
  return new URL(environment.apiUrl).origin + (cleaned.startsWith('/') ? '' : '/') + cleaned;
}
