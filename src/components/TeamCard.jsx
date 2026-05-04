export default function TeamCard({ member }) {
  return (
    <div className="bg-light-beige rounded-lg shadow-md p-4 flex flex-col items-center hover:shadow-lg transition-shadow">
      <img src={member.image} alt={member.name} className="w-24 h-24 rounded-full object-cover mb-3 border-4 border-honey-gold" />
      <h3 className="text-lg font-bold text-dark-brown mb-1">{member.name}</h3>
      <p className="text-olive-green font-semibold mb-2">{member.role}</p>
      <ul className="text-charcoal text-sm list-disc list-inside mb-2">
        {member.contributions.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
