import { notFound } from "next/navigation";
import { CHARACTERS } from "@/data/characters";
import { LessonPlayer } from "@/components/lesson-player";

export const dynamicParams = false;

export function generateStaticParams() {
  return CHARACTERS.map((c) => ({ id: c.id }));
}

export default async function LearnPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lesson = CHARACTERS.find((c) => c.id === id);
  if (!lesson) notFound();
  return <LessonPlayer lesson={lesson} />;
}
