import Link from 'next/link';
import { getPosts } from '../../lib/buttercms';
import styles from '../../styles/blog.module.scss';

function formatDate(rawDate) {
  const date = new Date(rawDate);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export const metadata = {
  title: 'Blog | Wei Xu',
  description: "Check out Wei Xu's developer blog posts.",
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className={styles.blog}>
      <div className={styles.list}>
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className={styles.card}>
            {post.featured_image && (
              <div
                className={styles.cardImage}
                style={{ backgroundImage: `url("${post.featured_image}")` }}
              />
            )}
            <div className={styles.cardBody}>
              <h2 className={styles.cardTitle}>{post.title}</h2>
              <p className={styles.cardDate}>{formatDate(post.published)}</p>
              <p className={styles.cardDescription}>{post.summary}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
