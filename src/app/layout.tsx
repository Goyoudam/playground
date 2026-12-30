import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Goyoudam’s playground | 책과 뒹굴며 노는 놀이터",
  description: "읽고, 질문하고, 이야기하며 생각을 키우는 고등학생을 위한 책 놀이터.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
