import { getPageBySlug } from '@/lib/strapi';
import { Markdown } from 'react-markdown';

export default async function AboutPage() {
  const page = await getPageBySlug('about');

  if (!page) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-4">Trang không tồn tại</h1>
        <p className="text-lg text-gray-700">Nội dung của trang này chưa được tạo.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">{page.attributes.title}</h1>
      <div className="prose lg:prose-xl">
        <Markdown>{page.attributes.content}</Markdown>
      </div>
    </div>
  );
}