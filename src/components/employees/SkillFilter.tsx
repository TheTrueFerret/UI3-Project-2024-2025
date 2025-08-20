"use client";

import { useCallback, useState, ChangeEvent, KeyboardEvent } from "react";

interface SkillFilterProps {
  skills: string[];
  onChange: (skills: string[]) => void;
  className?: string;
  placeholder?: string;
}

export function SkillFilter({
  skills,
  onChange,
  className,
  placeholder = "Type skill and press Enter or comma",
}: SkillFilterProps) {
  const [skillInput, setSkillInput] = useState("");

  const addSkill = useCallback(
    (raw: string) => {
      const parts = raw
        .split(",")
        .map((p) => p.trim())
        .filter(Boolean);
      if (parts.length === 0) return;

      const lowerPrev = new Set(skills.map((s) => s.toLowerCase()));
      const newSkills = [...skills];
      for (const p of parts) {
        if (!lowerPrev.has(p.toLowerCase())) {
          newSkills.push(p);
          lowerPrev.add(p.toLowerCase());
        }
      }
      onChange(newSkills);
    },
    [skills, onChange]
  );

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      if (skillInput.trim() !== "") {
        addSkill(skillInput);
        setSkillInput("");
      }
    } else if (e.key === "Backspace" && skillInput === "") {
      // remove last skill when input is empty
      onChange(skills.slice(0, -1));
    }
  };

  const removeSkill = (skill: string) => {
    onChange(skills.filter((s) => s !== skill));
  };

  return (
    <div className={className}>
      <label className="mb-1 block text-sm font-medium">Skills</label>
      <div className="flex gap-2">
        <input
          type="text"
          value={skillInput}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setSkillInput(e.target.value)
          }
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="flex-1 rounded-md border px-3 py-2 text-sm"
          aria-label="Add skill filter"
        />
        <button
          type="button"
          onClick={() => {
            if (skillInput.trim() !== "") {
              addSkill(skillInput);
              setSkillInput("");
            }
          }}
          className="rounded-md bg-neutral-100 px-3 py-2 text-sm"
          aria-label="Add skill"
        >
          Add
        </button>
      </div>

      <div className="mt-2 flex flex-wrap gap-2">
        {skills.map((s) => (
          <div
            key={s}
            className="flex items-center gap-2 rounded-full border
                       border-neutral-300 bg-neutral-50 px-3 py-1 text-sm"
          >
            <span>{s}</span>
            <button
              onClick={() => removeSkill(s)}
              aria-label={`Remove ${s}`}
              className="rounded-full px-1 text-neutral-600 hover:text-neutral-800"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}