"use client";

import { useCallback, useState, ChangeEvent, KeyboardEvent } from "react";
import { PrimaryButton } from "../universal/buttons/PrimaryButton";

interface SkillFilterProps {
  skills: string[];
  onChange: (skills: string[]) => void;
  placeholder?: string;
}

export function SkillFilter({
  skills,
  onChange,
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
    [skills, onChange],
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
    <div className="flex flex-col">
      <label className="mb-1 block text-sm font-semibold text-gray-700 dark:text-zinc-400">
        Filter by Skills:
      </label>
      <div className="flex gap-2">
        <input
          type="text"
          value={skillInput}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setSkillInput(e.target.value)
          }
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full flex-1 appearance-none rounded-xl border-2 border-gray-300 px-3 py-3 text-sm focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none dark:border-zinc-600 dark:bg-black"
          aria-label="Add skill filter"
        />
        <PrimaryButton
          name="Add Skill"
          onClick={() => {
            if (skillInput.trim() !== "") {
              addSkill(skillInput);
              setSkillInput("");
            }
          }}
        />
      </div>

      {skills && (
        <div className="mt-2 flex flex-wrap gap-2">
          {skills.map((s, idx) => (
            <span
              key={idx}
              className="rounded-xl border-2 border-indigo-600 px-3 py-2 dark:bg-black"
            >
              {s}
              <button
                type="button"
                onClick={() => removeSkill(s)}
                className="hover:text-indigo-70 text-md ml-2 cursor-pointer text-rose-600"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
