interface SkillsRowProps {
  skills: string[];
}

export function SkillsRow({ skills }: SkillsRowProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((skill, index) => (
        <span
          key={index}
          className="inline-flex items-center rounded-lg bg-indigo-600 px-2 py-1 text-xs
                     font-medium text-white sm:px-3 sm:text-sm"
        >
          {skill}
        </span>
      ))}
    </div>
  );
}