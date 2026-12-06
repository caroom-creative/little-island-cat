import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CHARACTERS } from "@/data/characters";
import { LessonPlayer } from "@/components/lesson-player";

export const dynamicParams = false;

export function generateStaticParams() {
  return CHARACTERS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const lesson = CHARACTERS.find((c) => c.id === id);
  if (!lesson) return { title: "找不到這一頁" };
  return { title: lesson.char };
}

export default async function LearnPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lesson = CHARACTERS.find((c) => c.id === id);
  if (!lesson) notFound();
  return <LessonPlayer key={lesson.id} lesson={lesson} />;
}
