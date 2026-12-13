import CardGrid from './CardGrid';

const cards = [
  ['01 / FRONTEND', 'Frontend', 'React · Next.js · TypeScript'],
  ['02 / BACKEND', 'Backend', 'Node.js · APIs · Databases'],
  ['03 / IN PRACTICE', 'In practice', 'Responsive UI · Git · Problem solving'],
];

export default function Services() {
  return <section className="section dark" id="services"><div className="inner"><p className="eyebrow">03 / My toolkit</p><h2>Ideas into <em>useful things.</em></h2><CardGrid cards={cards} /></div></section>;
}
