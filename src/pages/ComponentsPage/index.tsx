import { componentList } from "@/pages/componentList";
import ButtonGroupPage from "@/pages/ComponentsPage/button-groups";
import ButtonsPage from "@/pages/ComponentsPage/buttons";
import IconButtonsPage from "@/pages/ComponentsPage/icon-buttons";
import LoadingIndicatorPage from "@/pages/ComponentsPage/loading-indicator";
import SegmentedButtonsPage from "@/pages/ComponentsPage/segmented-buttons";
import SplitButtonsPage from "@/pages/ComponentsPage/split-buttons";
import { SliderPage } from "@/pages/ComponentsPage/sliders";
import { Navigate, useParams } from "react-router";
import SwitchesPage from "@/pages/ComponentsPage/switches";
import CardsPage from "@/pages/ComponentsPage/cards";
import DialogsPage from "@/pages/ComponentsPage/dialog";
import TabsPage from "@/pages/ComponentsPage/tabs";
import TextFieldsPage from "@/pages/ComponentsPage/text-fields";
import ProgressIndicatorPage from "@/pages/ComponentsPage/progress-indicator";

const pages = {
  buttons: ButtonsPage,
  "button-groups": ButtonGroupPage,
  "icon-buttons": IconButtonsPage,
  "loading-indicator": LoadingIndicatorPage,
  "segmented-buttons": SegmentedButtonsPage,
  sliders: SliderPage,
  "split-buttons": SplitButtonsPage,
  switches: SwitchesPage,
  cards: CardsPage,
  dialogs: DialogsPage,
  tabs: TabsPage,
  "text-fields": TextFieldsPage,
  "progress-indicators": ProgressIndicatorPage,
} as const;

export function ComponentPage() {
  const { slug } = useParams();
  const component = componentList.find((item) => item.slug === slug);
  const Page = slug && slug in pages ? pages[slug as keyof typeof pages] : undefined;

  if (!component || !Page) return <Navigate to="/components" replace />;
  return <Page />;
}
