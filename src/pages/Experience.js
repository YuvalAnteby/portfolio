import React from 'react';
import {experience} from '../content/personalInfo';

const Experience = () => (
    <div className="px-4 md:px-6">
        <h2 className="mb-10 font-mono mt-3 text-3xl md:text-5xl font-bold tracking-[-0.03em] text-[#00FF33]">Experience</h2>
        <div className="space-y-6">
            {experience.map((job) => (
                <article key={job.company} className="max-w-4xl rounded-xl border border-white/10 bg-slate-950/90 p-5 md:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="text-xl font-semibold text-white md:text-2xl">
                            {job.role} <span className="text-cyan-300">@ {job.company}</span>
                        </h3>
                        <p className="font-mono text-xs text-cyan-50/60">{job.type} · {job.period}</p>
                    </div>
                    {job.summary && <p className="mt-3 text-sm leading-6 text-cyan-50/70 md:text-base">{job.summary}</p>}
                    {job.stack?.length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {job.stack.map((tech) => (
                                <li key={tech} className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-cyan-50/80">{tech}</li>
                            ))}
                        </ul>
                    )}
                </article>
            ))}
        </div>
    </div>
);

export default Experience;
