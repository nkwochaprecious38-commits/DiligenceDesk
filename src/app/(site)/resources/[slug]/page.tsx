import { PostPage } from '@/components/PostPage';
import { posts } from '@/lib/content';
export const generateStaticParams = () => posts('resource').map((p) => ({ slug: p.slug }));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { return <PostPage slug={(await params).slug} kind="resource" />; }
