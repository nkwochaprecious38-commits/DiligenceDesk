import type { Metadata } from 'next';
import { PostList } from '@/components/PostList';
import { posts } from '@/lib/content';
export const metadata: Metadata = { title: 'Resources', description: 'Guides for diligence, contract review and deal teams.' };
export default function Page() { return <PostList posts={posts('resource')} base="/resources" title="Resources" />; }
