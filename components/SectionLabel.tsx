export default function SectionLabel({
  children,
  align = "left",
}: {
  children: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <p className={`eyebrow ${align === "center" ? "text-center" : "text-left"}`}>
      {children}
    </p>
  );
}
