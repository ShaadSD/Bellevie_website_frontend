import { API_BASE_URL } from '@/lib/constants';

export interface Subcategory {
  id: number;
  category: number;
  name: string;
  icon: string | null;
}

type SubcategoryResponse = Subcategory[] | {
  results?: Subcategory[];
  next?: string | null;
};

const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);
const MAX_REDIRECTS = 5;

function getConfiguredApiBase(): URL {
  let apiBase: URL;
  try {
    apiBase = new URL(API_BASE_URL);
  } catch {
    throw new Error('API_BASE_URL must be an absolute HTTP(S) URL.');
  }

  if (
    !['http:', 'https:'].includes(apiBase.protocol) ||
    apiBase.username ||
    apiBase.password ||
    apiBase.search ||
    apiBase.hash
  ) {
    throw new Error('API_BASE_URL must use HTTP(S) and cannot contain credentials, a query, or a hash.');
  }

  return apiBase;
}

function assertApiOrigin(url: URL, expectedOrigin: string): URL {
  if (
    !['http:', 'https:'].includes(url.protocol) ||
    url.origin !== expectedOrigin ||
    url.username ||
    url.password
  ) {
    throw new Error('Rejected pagination URL outside the configured API origin.');
  }

  return url;
}

async function fetchApiPage(url: URL, apiOrigin: string): Promise<Response> {
  const visited = new Set<string>();
  let currentUrl = assertApiOrigin(url, apiOrigin);

  for (let redirectCount = 0; ; redirectCount += 1) {
    if (visited.has(currentUrl.href)) {
      throw new Error('API redirect loop detected.');
    }
    visited.add(currentUrl.href);

    const response = await fetch(currentUrl, {
      headers: { accept: 'application/json' },
      redirect: 'manual',
      next: { revalidate: 3600 },
    });

    if (!REDIRECT_STATUSES.has(response.status)) return response;
    if (redirectCount >= MAX_REDIRECTS) {
      throw new Error('API exceeded the redirect limit.');
    }

    const location = response.headers.get('location');
    if (!location) throw new Error('API redirect did not include a location.');

    currentUrl = assertApiOrigin(new URL(location, currentUrl), apiOrigin);
  }
}

/** Fetch every API page while restricting pagination and redirects to API_BASE_URL's origin. */
export async function getAllSubcategories(categoryId: string): Promise<Subcategory[]> {
  const apiBase = getConfiguredApiBase();
  const apiOrigin = apiBase.origin;
  const apiRoot = API_BASE_URL.replace(/\/+$/, '');
  const baseUrl = new URL(
    apiRoot + '/popular-service/subcategories/?category=' + encodeURIComponent(categoryId),
  );
  assertApiOrigin(baseUrl, apiOrigin);

  const all: Subcategory[] = [];
  const visited = new Set<string>();
  let url: URL | null = baseUrl;

  while (url && !visited.has(url.href)) {
    visited.add(url.href);
    const response = await fetchApiPage(url, apiOrigin);
    if (!response.ok) return all;

    const data = (await response.json()) as SubcategoryResponse;
    if (Array.isArray(data)) {
      all.push(...data);
      break;
    }

    all.push(...(data.results ?? []));
    url = data.next
      ? assertApiOrigin(new URL(data.next, baseUrl), apiOrigin)
      : null;
  }

  return all;
}
