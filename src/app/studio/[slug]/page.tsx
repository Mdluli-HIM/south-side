import { notFound } from "next/navigation";
import SouthSideStudioDetail, {
  type SouthSideStudioArchiveItem,
} from "@/components/south-side/south-side-studio-detail";
import { studioArchiveItems } from "@/components/south-side/south-side-studio-data";

type StudioPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function formatStudioItem(item: (typeof studioArchiveItems)[number]): SouthSideStudioArchiveItem {
  return {
    slug: item.slug,
    number: item.id,
    title: item.title,
    eyebrow: item.type,
    location: item.location,
    category: item.type,
    year: item.year,
    archiveId: item.id,
    image: item.image,
    story: item.story,
    note: item.intro,
    services: item.services,
    materials: item.materials,
  };
}

export function generateStaticParams() {
  return studioArchiveItems.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: StudioPageProps) {
  const { slug } = await params;
  const item = studioArchiveItems.find((entry) => entry.slug === slug);

  if (!item) {
    return {
      title: "Heritage Archive — Xibelani",
    };
  }

  return {
    title: `${item.title} — Xibelani Heritage`,
    description: item.intro,
  };
}

export default async function StudioDetailPage({ params }: StudioPageProps) {
  const { slug } = await params;

  const currentIndex = studioArchiveItems.findIndex(
    (entry) => entry.slug === slug,
  );

  if (currentIndex === -1) {
    notFound();
  }

  const currentItem = studioArchiveItems[currentIndex];

  const previousRawItem =
    currentIndex > 0
      ? studioArchiveItems[currentIndex - 1]
      : studioArchiveItems[studioArchiveItems.length - 1];

  const nextRawItem =
    currentIndex < studioArchiveItems.length - 1
      ? studioArchiveItems[currentIndex + 1]
      : studioArchiveItems[0];

  return (
    <SouthSideStudioDetail
      item={formatStudioItem(currentItem)}
      previousItem={formatStudioItem(previousRawItem)}
      nextItem={formatStudioItem(nextRawItem)}
    />
  );
}
