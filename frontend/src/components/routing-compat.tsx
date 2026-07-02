import { Link as RRDLink, useNavigate as RRDuseNavigate, useLocation, useParams } from "react-router-dom";
import React from "react";

// Re-export Outlet from react-router-dom so layout pages can import it
export { Outlet } from "react-router-dom";

// Compatibility Link component that supports TanStack Router's 'params' property
export const Link = React.forwardRef<HTMLAnchorElement, any>(({ to, params, ...props }, ref) => {
  let resolvedTo = to || "";
  if (params && typeof to === "string") {
    resolvedTo = to;
    for (const [key, value] of Object.entries(params)) {
      resolvedTo = resolvedTo.replace(`$${key}`, value).replace(`:${key}`, value);
    }
  }
  return <RRDLink ref={ref} to={resolvedTo} {...props} />;
});

Link.displayName = "Link";

// Compatibility useNavigate hook that supports TanStack Router's navigate options
export function useNavigate() {
  const navigate = RRDuseNavigate();
  return (opts: any) => {
    if (typeof opts === "string") {
      navigate(opts);
    } else if (opts && typeof opts === "object") {
      let resolvedTo = opts.to || "";
      if (opts.params && typeof resolvedTo === "string") {
        for (const [key, value] of Object.entries(opts.params)) {
          resolvedTo = resolvedTo.replace(`$${key}`, value).replace(`:${key}`, value);
        }
      }
      navigate(resolvedTo, { replace: opts.replace });
    }
  };
}

// Compatibility useRouterState hook to resolve location.pathname
export function useRouterState(opts?: { select?: (state: any) => any }) {
  const location = useLocation();
  const state = { location };
  if (opts?.select) {
    return opts.select(state);
  }
  return state;
}

// Compatibility useRouter hook for back/navigate/invalidate action
export function useRouter() {
  const navigate = useNavigate();
  const location = useLocation();
  return {
    navigate,
    invalidate: () => {}, // no-op in standard React Router SPA
    history: {
      back: () => window.history.back(),
    },
  };
}

interface CreateFileRouteConfig {
  loader?: (opts: { params: Record<string, string | undefined> }) => any;
  head?: (opts: { loaderData: any }) => any;
  component: React.ComponentType<any>;
  notFoundComponent?: React.ComponentType<any>;
  errorComponent?: React.ComponentType<any>;
}

// Dummy createFileRoute to bridge route-level params and data loaders
export function createFileRoute(path: string) {
  return (config: CreateFileRouteConfig) => {
    const component = config.component;
    if (component) {
      (component as any).loader = config.loader;
      (component as any).head = config.head;
      (component as any).notFoundComponent = config.notFoundComponent;
      (component as any).errorComponent = config.errorComponent;
    }
    return {
      useLoaderData: (): any => {
        const params = useParams();
        if (config.loader) {
          return config.loader({ params });
        }
        return {};
      },
    };
  };
}

export function notFound() {
  return new Error("Not Found");
}
