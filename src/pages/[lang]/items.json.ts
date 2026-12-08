/**
 * Tooltip data for every item in items.json, one file per language
 * (/es/items.json, /en/items.json). Pages load it on the first hover or focus
 * on an item name, so it does not weigh on page load.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { LOCALES, type Locale } from '../../i18n/routes';
import { items } from '../../lib/data';
import { iconPath } from '../../lib/icons';

export const getStaticPaths = (() => LOCALES.map((lang) => ({ params: { lang } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) => {
  const locale = params['lang'] as Locale;
  const entries = Object.fromEntries(
    items.map((item) => [
      item.id,
      {
        name: item.name[locale],
        english: locale !== 'en' && item.name.en !== item.name[locale] ? item.name.en : undefined,
        quality: item.quality,
        icon: iconPath(item.icon),
        slot: item.slot[locale],
        stats: item.stats.map((line) => line[locale]),
        effects: item.effects.map((line) => line[locale]),
        requires: item.requires?.[locale],
        href: `https://www.wowhead.com/forever/item=${item.wowhead}`,
      },
    ]),
  );
  return new Response(JSON.stringify(entries), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
