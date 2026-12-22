import { notFound } from 'next/navigation';

export default async function NotFoundPage({
    params,
}: {
    params: Promise<{ notFound: string[] }>;
}) {
    const { notFound: segments } = await params;
    const url = '/' + segments.join('/');
    notFound();
}