import { QueryClient, QueryFunction } from "@tanstack/react-query";

async function throwIfResNotOk(res: Response) {
  if (!res.ok) {
    const text = (await res.text()) || res.statusText;
    throw new Error(`${res.status}: ${text}`);
  }
}

// Overload signatures to support both the previous and new usages in the codebase
export async function apiRequest(method: string, url: string, data?: unknown): Promise<any>;
export async function apiRequest(url: string, options?: { method?: string; data?: unknown }): Promise<any>;
export async function apiRequest(
  methodOrUrl: string,
  urlOrOptions?: string | { method?: string; data?: unknown },
  dataArg?: unknown,
): Promise<any> {
  let method: string;
  let url: string;
  let data: unknown;

  // If the second argument is a string, it's the (method, url, data) signature
  if (typeof urlOrOptions === 'string') {
    method = methodOrUrl;
    url = urlOrOptions;
    data = dataArg;
  } else {
    // It's the (url, options) signature
    url = methodOrUrl;
    method = urlOrOptions?.method || 'GET';
    data = urlOrOptions?.data;
  }
  
  const res = await fetch(url, {
    method,
    headers: data ? { "Content-Type": "application/json" } : {},
    body: data ? JSON.stringify(data) : undefined,
    credentials: "include",
  });

  await throwIfResNotOk(res);

  // Note: the previous implementation returned Promise<any> and did res.json() internally
  // We maintain that behavior here but support the method, url signature
  try {
    return await res.json();
  } catch (e) {
    return res; // Fallback to raw response if json parsing fails
  }
}

type UnauthorizedBehavior = "returnNull" | "throw";
export const getQueryFn: <T>(options: {
  on401: UnauthorizedBehavior;
}) => QueryFunction<T> =
  ({ on401: unauthorizedBehavior }) =>
  async ({ queryKey }) => {
    const res = await fetch(queryKey[0] as string, {
      credentials: "include",
    });

    if (unauthorizedBehavior === "returnNull" && res.status === 401) {
      return null;
    }

    await throwIfResNotOk(res);
    return await res.json();
  };

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: getQueryFn({ on401: "throw" }),
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});
