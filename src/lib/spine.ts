/* Loads the fixed home-page copy once for a direction's page. */
import { getCollection, render } from 'astro:content';
import { getReading } from './reading';
export async function getSpine(slug: string) {
  const load = async (name: 'sections' | 'voices') =>
    Promise.all(
      (await getCollection(name)).sort((a, b) => a.data.order - b.data.order)
        .map(async (e) => ({ data: e.data as any, Body: (await render(e)).Content })),
    );
  const sections = await load('sections');
  const voices = await load('voices');
  const by = (id: string) => sections.find((s) => s.data.slug_id === id)!;
  const reading = (await getReading()).map((r) => ({ href: `/${slug}/reading/${r.id}/`, title: r.data.title }));
  return { scaleup: by('scaleup'), trust: by('trust'), why: by('why'), coalition: by('coalition'), voices, reading: reading[0] };
}
