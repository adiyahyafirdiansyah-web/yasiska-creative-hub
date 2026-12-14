import { Link } from "react-router-dom";
import { Badge } from "../ui";
import {
  formatMadingDate,
  isMadingDeadlineExpired,
} from "../../services/madingService";
import type { MadingPost } from "../../types";

type MadingPostCardProps = {
  post: MadingPost;
};

function getExcerpt(content: string): string {
  const normalized = content.trim().replace(/\s+/g, " ");
  if (normalized.length <= 180) {
    return normalized;
  }

  return `${normalized.slice(0, 177).trimEnd()}...`;
}

export function MadingPostCard({ post }: MadingPostCardProps) {
  const publishedAt = post.publishedAt ?? post.createdAt;
  const expired =
    post.category === "Kesempatan" &&
    isMadingDeadlineExpired(post.deadline);

  return (
    <article className="grid gap-3 border-t border-border py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-6">
      <div className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="neutral">{post.category}</Badge>
          {expired && <Badge variant="neutral">Kedaluwarsa</Badge>}
        </div>
        <h3 className="mt-2 font-editorial text-xl leading-snug sm:text-2xl">
          <Link
            className="underline decoration-transparent underline-offset-4 hover:decoration-ink focus-visible:decoration-ink"
            to={`/mading/${post.slug}`}
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-6 text-ink">{getExcerpt(post.content)}</p>
      </div>
      <time
        className="text-sm text-muted sm:pt-1"
        dateTime={publishedAt}
      >
        {formatMadingDate(publishedAt)}
      </time>
    </article>
  );
}
