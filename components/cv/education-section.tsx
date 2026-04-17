export function EducationSection() {
  const educations = [
    { level: "SMP", school: "SMP Islam Cendekia El-Hakim" },
    { level: "SMK", school: "SMTI Banda Aceh" },
  ];

  return (
    <section className="mt-6">
      <h2 className="text-xl font-bold text-black mb-2">Pendidikan</h2>
      <ul className="list-disc pl-5 text-gray-700 space-y-1">
        {educations.map((edu, index) => (
          <li key={index}>
            {edu.level} - {edu.school}
          </li>
        ))}
      </ul>
    </section>
  );
}
