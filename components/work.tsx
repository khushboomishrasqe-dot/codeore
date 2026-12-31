import Link from 'next/link';
import { brand, projects } from '../lib/content';
import { Arrow } from './brand';
import { ProjectVisual } from './experiences';

export function ProjectList() {
  return <><p className="attribution">{brand.attribution} <a href={brand.workSource}>Case study source ↗</a></p>
    <div className="project-list">{projects.map((project, i) => <article key={project.slug}>
      <Link href={'/work/' + project.slug}><ProjectVisual project={project}/><div className="project-caption">
        <span>0{i + 1} /</span><div><h3>{project.name}</h3><p>{project.kind}</p></div><span className="project-arrow"><Arrow diagonal/></span>
      </div></Link>
    </article>)}</div></>;
}
