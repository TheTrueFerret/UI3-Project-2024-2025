"use client";

export default function DepartmentPage({
  params,
}: {
  params: { slug: string };
}) {
  return (
    <div>
      <h1>Department Page</h1>
      <p>Department ID: {params.slug}</p>
    </div>
  );
}
