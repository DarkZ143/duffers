"use client";

import { createContext, useContext, useState } from "react";
import GlobalLoader from "@/components/ui/GlobalLoader";

const LoaderContext = createContext({
  show: () => {},
  hide: () => {},
});

export const useRouteLoader = () => useContext(LoaderContext);

export default function RouteLoaderProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(false);

  const show = () => setLoading(true);
  const hide = () => setLoading(false);

  return (
    <LoaderContext.Provider value={{ show, hide }}>
      {loading && <GlobalLoader />}
      {children}
    </LoaderContext.Provider>
  );
}