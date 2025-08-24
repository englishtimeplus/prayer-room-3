import fs from "fs";
import path from "path";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default async function DocPage({
  params,
}: {
  params: { slug: string };
}) {
  const filePath = path.join(process.cwd(), "content", `${params.slug}.md`);

  // 파일 없을 때 예외 처리
  if (!fs.existsSync(filePath)) {
    return <div className="text-red-500">문서를 찾을 수 없습니다.</div>;
  }

  const fileContent = fs.readFileSync(filePath, "utf-8");

  return (
    <div className="prose prose-slate max-w-3xl">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{fileContent}</ReactMarkdown>
    </div>
  );
}
