const threads = [
  'M846 211 C883 212 910 231 930 260 C952 291 958 320 986 337 C995 343 1005 347 1014 350',
  'M790 379 C812 389 840 390 862 383 C887 374 908 368 931 362 C950 359 968 354 984 355 L1079 354',
  'M832 507 C876 507 918 493 950 467 C975 447 982 421 1006 405 C1027 391 1044 377 1060 360',
  'M1395 210 C1345 210 1310 185 1268 181 C1222 177 1181 198 1152 225 C1128 247 1112 278 1096 315',
  'M1446 364 C1398 365 1360 380 1326 369 C1286 356 1248 349 1212 350 C1172 351 1145 352 1110 351',
  'M1387 543 C1340 540 1304 516 1274 487 C1245 459 1225 431 1195 415 C1170 401 1145 386 1122 368',
];

function HeroThreads() {
  return <svg className="hero-threads" viewBox="0 0 1668 948" preserveAspectRatio="none" aria-hidden="true">{threads.map((path, index) => <g key={path} className={`thread-pair pair-${index + 1}`}><path className="moving" d={path} /><path className="moving soft" d={path} /></g>)}</svg>;
}

export default function Hero() {
  return <section className="hero" aria-label="Tracy Kiprop introduction"><img className="poster" src={`${import.meta.env.BASE_URL}assets/portfolio-poster.png`} alt="Tracy Kiprop portfolio blueprint" /><HeroThreads /><a className="hero-link hero-work" href="#projects" aria-label="View work">View projects ↘</a></section>;
}
