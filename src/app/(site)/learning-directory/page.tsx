import { DirectoryView } from '@/components/content/directory-view';
import { getContent } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export function generateMetadata() {
  const section = getContent().sections.find((s) => s.slug === 'learning-directory');
  return pageMetadata('Learning Directory', section?.description ?? '', '/learning-directory');
}

export default function LearningDirectoryPage() {
  return <DirectoryView />;
}
