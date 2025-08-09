import qs from 'qs';

const STRAPI_API_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337';

async function fetchAPI(path: string, urlParamsObject = {}, options = {}) {
  try {
    const mergedOptions = {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    };
    const queryString = qs.stringify(urlParamsObject);
    const requestUrl = `${STRAPI_API_URL}/api${path}${queryString ? `?${queryString}` : ''}`;

    const response = await fetch(requestUrl, mergedOptions);

    if (!response.ok) {
      console.error(response.statusText);
      throw new Error(`An error occurred please try again`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw new Error(`An error occurred please try again`);
  }
}

export async function getPageBySlug(slug: string) {
  const pages = await fetchAPI('/pages', {
    filters: {
      slug: {
        $eq: slug,
      },
    },
    populate: 'deep',
  });
  return pages?.data;
}

export async function getProjects() {
  const projects = await fetchAPI('/projects', {
    populate: 'deep',
  });
  return projects?.data;
}

export async function getServices() {
  const services = await fetchAPI('/services', {
    populate: 'deep',
  });
  return services?.data;
}