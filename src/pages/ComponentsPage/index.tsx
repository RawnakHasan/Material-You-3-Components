import { componentList } from "@/pages/componentList";
import ButtonsPage from "@/pages/ComponentsPage/buttons";
import { Navigate, useParams } from "react-router";

const pages = {
  buttons: ButtonsPage,
} as const;

export function ComponentPage() {
  const { slug } = useParams();
  const component = componentList.find((item) => item.slug === slug);
  const Page = slug && slug in pages ? pages[slug as keyof typeof pages] : undefined;

  if (!component || !Page) return <Navigate to="/components" replace />;
  return <Page />;
}
