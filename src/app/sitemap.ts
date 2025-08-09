import { getProjects, getServices } from '@/lib/strapi';
import { MetadataRoute } from 'next';

const URL = 'https://steyg.agency'; // Replace with your actual domain

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const services = await getServices();

  const projectUrls = projects.map((project: any) => ({
    url: `${URL}/projects/${project.attributes.slug}`,
    lastModified: new Date(project.attributes.updatedAt),
  }));

  const serviceUrls = services.map((service: any) => ({
    url: `${URL}/services/${service.attributes.slug}`,
    lastModified: new Date(service.attributes.updatedAt),
  }));

  const staticUrls = [
    { url: URL, lastModified: new Date() },
    { url: `${URL}/about`, lastModified: new Date() },
    { url: `${URL}/contact`, lastModified: new Date() },
    { url: `${URL}/lookbook`, lastModified: new Date() },
  ];

  return [...staticUrls, ...projectUrls, ...serviceUrls];
}