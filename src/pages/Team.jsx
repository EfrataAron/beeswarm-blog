import { useTeam } from "../hooks/useContent";
import TeamCard from "../components/TeamCard";

export default function Team() {
  const { team, loading } = useTeam();
  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold text-dark-brown mb-8">Meet the Team</h1>
      {loading ? (
        <p className="text-charcoal">Loading team...</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {team.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      )}
    </div>
  );
}
