import React from 'react'
import { 
  Github, 
  ExternalLink, 
} from 'lucide-react';


const ProjectCard = ({ project }) => {
  if (!project) {
    return null;
  }
  
  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 hover:-translate-y-2 hover:border-emerald-500/30 hover:shadow-2xl transition-all duration-300 flex flex-col group">
      <div className="flex justify-between items-start mb-6">
        <div className="p-3 bg-slate-900 rounded-lg text-emerald-400 group-hover:text-emerald-300 transition-colors">
          {project.icon}
        </div>
        
        <div className="flex gap-4">
          <a 
            href={project.githubLink} 
            target="_blank" 
            rel="noreferrer" 
            className="text-slate-400 hover:text-white transition-colors"
            aria-label={`GitHub repository for ${project.title}`}
          >
            <Github size={20} />
          </a>
          {project.liveLink && project.liveLink.length > 0 && (
            <a 
              href={project.liveLink} 
              target="_blank" 
              rel="noreferrer" 
              className="text-slate-400 hover:text-white transition-colors"
              aria-label={`Live link for ${project.title}`}
            >
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>

      <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-emerald-400 transition-colors">{project.title}</h3>
      
      <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tech.map((tech, i) => (
          <span key={i} className="text-xs font-mono text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">
            {tech}
          </span>
        ))}
      </div>
    </div>  
  );
};

export default ProjectCard;