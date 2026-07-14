export default function SectionLabel({
  children,
  align = "left",
}: {
  children: string;
  align?: "left" | "center";
}) {
  return (
    <p className={`eyebrow ${align === "center" ? "text-center" : "text-left"}`}>
      {children}
    </p>
  );
}
