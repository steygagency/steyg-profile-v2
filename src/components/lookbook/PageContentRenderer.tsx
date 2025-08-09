import React from 'react';
import { ParsedPage } from '../../utils/content-parser';

// Import tất cả các loại trang
import AIPowerPage from './page-types/AIPowerPage';
import BackCoverPage from './page-types/BackCoverPage';
import CaseStudiesIntroPage from './page-types/CaseStudiesIntroPage';
import CaseStudyContentPage from './page-types/CaseStudyContentPage';
import CaseStudyPage from './page-types/CaseStudyPage';
import CaseStudyVisualPage from './page-types/CaseStudyVisualPage';
import ContactPage from './page-types/ContactPage';
import CoreValuesPage from './page-types/CoreValuesPage';
import CoverPage from './page-types/CoverPage';
import LetterPage from './page-types/LetterPage';
import PhilosophyPage from './page-types/PhilosophyPage';
import ProcessPage from './page-types/ProcessPage';
import ServicesPage from './page-types/ServicesPage';
import StoryPage from './page-types/StoryPage';
import TableOfContentsPage from './page-types/TableOfContentsPage';
import TeamPage from './page-types/TeamPage';

interface PageContentRendererProps {
  page: ParsedPage;
}

// Ánh xạ từ page.type sang component tương ứng
const componentMap: { [key: string]: React.ComponentType<any> } = {
  ai_power: AIPowerPage,
  back_cover: BackCoverPage,
  case_studies_intro: CaseStudiesIntroPage,
  case_study_content: CaseStudyContentPage,
  case_study: CaseStudyPage,
  case_study_visual: CaseStudyVisualPage,
  contact: ContactPage,
  core_values: CoreValuesPage,
  cover: CoverPage,
  letter: LetterPage,
  philosophy: PhilosophyPage,
  process: ProcessPage,
  services: ServicesPage,
  story: StoryPage,
  table_of_contents: TableOfContentsPage,
  team: TeamPage,
};

export default function PageContentRenderer({ page }: PageContentRendererProps) {
  const ComponentToRender = componentMap[page.type];

  if (!ComponentToRender) {
    return <div>Lỗi: Không tìm thấy component cho loại trang "{page.type}"</div>;
  }

  return <ComponentToRender data={page.data} />;
}