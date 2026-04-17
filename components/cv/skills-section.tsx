export function SkillsSection() {
  const skills = ["HTML", "CSS", "JavaScript", "UI Design"];

  return (
    <section className="mt-6">
      <h2 className="text-xl font-bold text-black mb-2">Skill</h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="bg-black text-white px-3 py-1.5 rounded-md text-sm"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
