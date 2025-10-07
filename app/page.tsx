import dynamic from "next/dynamic";

const ProgressPresentationWeb = dynamic(
  () => import("@/components/ProgressPresentationWeb"),
  { ssr: false }
);

export default function Page() {
  return <ProgressPresentationWeb />;
}
