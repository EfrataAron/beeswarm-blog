import { useAbout } from "../hooks/useContent";

export default function About() {
  const { about, loading } = useAbout();

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto py-10 px-4">
        <p className="text-charcoal">Loading...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold text-dark-brown mb-4">
        About the Project
      </h1>
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-forest-green mb-2">
          Problem Statement
        </h2>
        <p className="text-charcoal mb-4">{about.problem_statement}</p>
        <h2 className="text-xl font-semibold text-forest-green mb-2">
          Project Solution
        </h2>
        <p className="text-charcoal mb-4">{about.project_solution}</p>
      </section>
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-forest-green mb-2">
          Key Technologies
        </h2>
        <ul className="list-disc list-inside text-charcoal mb-4">
          {about.technologies.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
        <h2 className="text-xl font-semibold text-forest-green mb-2">
          Project Goals
        </h2>
        <ul className="list-disc list-inside text-charcoal mb-4">
          {about.goals.map((g, i) => (
            <li key={i}>{g}</li>
          ))}
        </ul>
      </section>
      <section className="mb-6">
        <p className="text-charcoal">{about.description}</p>
      </section>
    </div>
  );
}
