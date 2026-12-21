import type { Metadata } from 'next';
import { PostList } from '@/components/PostList';
import { posts } from '@/lib/content';
export const metadata: Metadata = { title: 'Blog', description: 'Product updates, engineering notes and company news from DiligenceDesk.' };
export default function Page() { return <PostList posts={posts('blog')} base="/blog" title="Blog" />; }
