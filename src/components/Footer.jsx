export default function Footer() {
  return (
    <footer className="bg-dark-brown text-cream py-6 text-center mt-8">
      <div className="mb-2">Bee Swarming and Abscondment Detection System (BSADS) &copy; {new Date().getFullYear()}</div>
      <div className="text-sm">
        University of [Your University] &middot; Supervisor: [Supervisor Name] &middot; <a href="https://github.com/[your-repo]" className="underline hover:text-warm-amber" target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
    </footer>
  );
}
