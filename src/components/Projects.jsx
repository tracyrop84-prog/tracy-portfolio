import CardGrid from './CardGrid';

const cards = [
  ['COMING SOON / 01', 'Selected work', 'Project stories, process notes, and lessons from things I build.'],
  ['COMING SOON / 02', 'Experiments', 'Small ideas where I practice interfaces, systems, and interaction.'],
  ['OPEN SLOT / 03', 'Your next project', 'A flexible space ready for the work I’m proud to share next.'],
];

export default function Projects() {
  return <section className="section" id="projects"><div className="inner"><p className="eyebrow">02 / Projects</p><h2>The work is <em>on its way.</em></h2><p className="copy">This portfolio is in progress. It will grow with real projects, experiments, and lessons learned along the way.</p><CardGrid cards={cards} /></div></section>;
}
