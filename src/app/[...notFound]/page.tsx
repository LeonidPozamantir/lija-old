import { notFound } from 'next/navigation';

export default async function NotFoundPage({
    params,
}: {
    params: Promise<{ notFound: string[] }>;
}) {
    const { notFound: segments } = await params;
    const url = '/' + segments.join('/');
    console.error(`404 ${url}`);
    notFound();
}