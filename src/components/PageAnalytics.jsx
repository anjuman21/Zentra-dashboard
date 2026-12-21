import React, { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";

// Vercel Web Analytics. Pages live in the hash (#/markets, #/help/article/…),
// so pass the page as the path; otherwise every visit would count as "/".
const readPath = () => {
  const route = window.location.hash.replace(/^#\/?/, "").split("?")[0];
  return `/${route}`;
};

// Group detail pages under one route: /help/article/withdrawal-pending → /help/[...sub].
const routeOf = (path) => {
  const [head, ...rest] = path.slice(1).split("/");
  return rest.length ? `/${head}/[...sub]` : path;
};

export default function PageAnalytics() {
  const [path, setPath] = useState(readPath);
  useEffect(() => {
    const onHash = () => setPath(readPath());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return <Analytics path={path} route={routeOf(path)} />;
}
