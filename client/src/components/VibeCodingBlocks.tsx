// Data-driven blocks of the Vibe Coding step. Everything shown comes from `t.vibeCoding` (i18n files or
// content.js), so principles, projects, stages and links can be added or edited without touching this file.
import { ExternalLink, RichText } from '@/components/RichText';
import type { Content } from '@/lib/i18n';

interface LinkItem {
  label: string;
  url: string;
}

interface Project {
  name: string;
  subtitle?: string;
  description?: string;
  approach?: string;
  features?: string[];
  stages?: { title: string; description: string; links?: LinkItem[] }[];
  note?: { title: string; paragraphs: string[] };
}

const isLink = (v: unknown): v is LinkItem =>
  !!v && typeof v === 'object' && typeof (v as LinkItem).url === 'string' && typeof (v as LinkItem).label === 'string';

function Paragraphs({ items, className }: { items?: string[]; className: string }) {
  return (
    <>
      {items?.map((text, i) => (
        <p key={i} className={className}>
          <RichText text={text} />
        </p>
      ))}
    </>
  );
}

function LinkList({ links }: { links: LinkItem[] }) {
  if (links.length === 0) return null;
  return (
    <dl className="mt-5 space-y-2 text-sm border-t border-slate-100 pt-4">
      {links.map(link => (
        <div key={link.url}>
          <dt className="font-semibold text-slate-900">{link.label}:</dt>
          <dd>
            <ExternalLink href={link.url} className="break-all font-normal">
              {link.url.replace(/^https?:\/\//, '')}
            </ExternalLink>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Principles({ data }: { data: Content['vibeCoding']['principles'] }) {
  return (
    <div className="mb-12">
      <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">{data.title}</h3>
      <ol className="grid md:grid-cols-3 gap-6">
        {data.items.map((item, i) => (
          <li key={i} className="border border-slate-200 rounded-lg p-6 bg-white space-y-3">
            <div className="text-blue-600 font-bold text-lg" aria-hidden="true">{i + 1}</div>
            <h4 className="text-lg font-bold text-slate-900">{item.title}</h4>
            <Paragraphs items={item.paragraphs} className="text-sm text-slate-600 leading-relaxed" />
            {item.highlight && (
              <p className="bg-blue-50 border border-blue-200 rounded p-3 text-sm font-medium text-blue-700">
                <RichText text={item.highlight} />
              </p>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** One card per object under `tools` (every key except the block title), in the order they are written. */
export function ProjectGrid({ tools }: { tools: Content['vibeCoding']['tools'] }) {
  const projects = Object.entries(tools).filter(([, v]) => typeof v === 'object') as unknown as [string, Project][];
  return (
    <div className="grid md:grid-cols-2 gap-8">
      {projects.map(([key, tool]) => (
        <div key={key} className="border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
          <h4 className="text-xl font-bold text-slate-900 mb-2">{tool.name}</h4>
          {tool.subtitle && (
            <p className="text-sm text-blue-600 font-semibold mb-3">
              <RichText text={tool.subtitle} />
            </p>
          )}
          {tool.description && <p className="text-sm text-slate-600 mb-4">{tool.description}</p>}
          {tool.approach && (
            <p className="text-sm text-slate-700 mb-4">
              <RichText text={tool.approach} />
            </p>
          )}
          <ul className="space-y-2">
            {tool.features?.map((feature, i) => (
              <li key={i} className="text-sm text-slate-700 flex items-start">
                <span className="text-green-600 mr-2" aria-hidden="true">✓</span>
                <span>
                  <RichText text={feature} />
                </span>
              </li>
            ))}
          </ul>
          {tool.stages && (
            <ol className="space-y-4">
              {tool.stages.map((stage, i) => (
                <li key={i}>
                  <h5 className="text-sm font-semibold text-slate-900 mb-1">
                    {i + 1}. {stage.title}
                  </h5>
                  <p className="text-sm text-slate-600 leading-relaxed">{stage.description}</p>
                  <LinkList links={stage.links ?? []} />
                </li>
              ))}
            </ol>
          )}
          {tool.note && (
            <div className="mt-5 bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-3">
              <h5 className="text-sm font-semibold text-blue-700">{tool.note.title}</h5>
              <Paragraphs items={tool.note.paragraphs} className="text-sm text-slate-700 leading-relaxed" />
            </div>
          )}
          {/* any { label, url } property of the project is listed as a resource link */}
          <LinkList links={Object.values(tool).filter(isLink)} />
        </div>
      ))}
    </div>
  );
}

export function Closing({ data }: { data: Content['vibeCoding']['closing'] }) {
  return (
    <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-8 text-center space-y-4">
      <h3 className="text-xl font-bold text-slate-900">{data.title}</h3>
      <Paragraphs items={data.paragraphs} className="text-sm text-slate-700 leading-relaxed max-w-3xl mx-auto" />
      <p className="text-lg font-semibold text-blue-700">{data.motto}</p>
    </div>
  );
}
