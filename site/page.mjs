// The page, made of Astryx components. build.mjs renders it to plain HTML, so visitors never download React.
import React from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Dialog} from '@astryxdesign/core/Dialog';
import {Heading} from '@astryxdesign/core/Heading';
import {Icon} from '@astryxdesign/core/Icon';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Layout, LayoutContent, LayoutFooter} from '@astryxdesign/core/Layout';
import {Link} from '@astryxdesign/core/Link';
import {List, ListItem} from '@astryxdesign/core/List';
import {MetadataList, MetadataListItem} from '@astryxdesign/core/MetadataList';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {ToggleButton} from '@astryxdesign/core/ToggleButton';

const h = React.createElement;
const noop = () => {};
const svg = (...paths) => h('svg', {viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true}, ...paths);
const halfMoon = svg(h('circle', {key: 1, cx: 12, cy: 12, r: 9}), h('path', {key: 2, d: 'M12 3v18a9 9 0 0 0 0-18z', fill: 'currentColor'}));

// GitHub's own mark, from their @primer/octicons package.
const githubMark = h('svg', {viewBox: '0 0 24 24', width: 24, height: 24, fill: 'currentColor', 'aria-hidden': true}, h('path', {d: 'M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943'}));

// Hero picture: where each app sits (x, y) on a 480 x 420 canvas, wired to Muse in the middle.
const HERO = {
  'home-assistant': [74, 72], immich: [240, 44], jellyfin: [406, 78],
  openlore: [44, 212], n8n: [436, 218],
  seerr: [80, 348], 'paperless-ngx': [240, 376], composio: [400, 350],
};

const Tile = ({c, px, style}) => h('span', {className: 'tile', style: {background: c.tile, ...style}},
  c.logo ? h('img', {src: c.logo, alt: '', loading: 'lazy', 'data-letter': c.title[0], width: px, height: px, style: {width: c.size, height: c.size}}) : c.title[0]);

const Hero = ({connectors, repo}) => {
  const spots = Object.entries(HERO).filter(([id]) => connectors[id]);
  return h('section', {className: 'hero wrap'},
    h('div', {className: 'pitch'},
      h(Heading, {level: 1}, 'Connect your apps to Muse'),
      h(Text, {as: 'p', display: 'block', type: 'large', weight: 'normal', color: 'secondary'}, 'Pick an app and send its setup prompt. Muse builds the connection and checks that it works.'),
      h(Text, {as: 'p', display: 'block', color: 'secondary'}, 'These are community custom connectors, not Muse’s official list. For apps Muse already supports, check Settings, then Connectors, in Muse first.'),
      h('div', {className: 'cta'},
        h(Button, {label: 'Browse connectors', variant: 'primary', size: 'lg', href: '#connectors'}),
        h(Button, {label: 'Ask Muse what to connect', variant: 'secondary', size: 'lg', href: 'https://muse.ai/chat?prompt=Help%20me%20decide%20which%20connectors%20to%20add.%20Fetch%20both%20lists%20from%20the%20Muse%20connectors%20directory%3A%20community%20connectors%20at%20https%3A//muse-custom-connectors.vercel.app/catalog.json%20and%20official%20connectors%20at%20https%3A//muse-custom-connectors.vercel.app/official.json.%20Then%2C%20using%20what%20you%20already%20know%20about%20me%20from%20our%20chat%20history%2C%20my%20preferences%2C%20goals%2C%20and%20the%20accounts%20and%20devices%20I%20already%20use%2C%20and%20skipping%20anything%20I%20already%20have%20connected%2C%20suggest%20the%2010%20connectors%20that%20would%20be%20most%20useful%20to%20me.%20For%20each%20one%20give%3A%20name%2C%20official%20or%20community%2C%20one%20line%20on%20why%20it%20fits%20me%20specifically%20%28name%20the%20habit%2C%20app%2C%20device%20or%20goal%20it%20matches%2C%20not%20generic%20benefits%29%2C%20what%20I%20need%20to%20set%20it%20up%2C%20its%20permission%20scope%20%28read-only%2C%20read-write%2C%20or%20I%20decide%29%2C%20and%20setup%20effort%20%28quick%2C%20medium%2C%20or%20involved%29.%20Rank%20by%20usefulness%20to%20me%2C%20not%20popularity.%20Flag%20anything%20that%20needs%20a%20paid%20account%2C%20a%20home%20server%2C%20or%20sensitive%20access%20like%20passwords%2C%20cameras%2C%20finances%20or%20health.%20Do%20not%20connect%20anything%20yet.%20End%20by%20asking%20which%20ones%20I%20want%2C%20and%20when%20I%20pick%2C%20walk%20me%20through%20setup%20one%20at%20a%20time%2C%20credentials%20only%20through%20Muse%27s%20secure%20flow%2C%20never%20in%20chat.%20If%20you%20do%20not%20know%20enough%20about%20me%20to%20personalize%20this%2C%20ask%20me%20up%20to%205%20quick%20questions%20first%20instead%20of%20guessing.'}),
        h(Button, {label: 'Request a connector', variant: 'secondary', size: 'lg', href: `${repo}/issues/new?template=connector-request.yml`, target: '_blank', rel: 'noopener'})),
      h(Text, {as: 'p', display: 'block', color: 'secondary', type: 'supporting'}, 'Want one that is not here? Request it, or ', h(Link, {href: `${repo}/issues?q=is%3Aissue+is%3Aopen+label%3Aenhancement`, target: '_blank', rel: 'noopener', hasUnderline: true}, 'vote on open requests'), ' with a thumbs-up.')),
    h('div', {className: 'map', 'aria-hidden': true},
      h('svg', {viewBox: '0 0 480 420', fill: 'none'},
        h('defs', null, h('linearGradient', {id: 'wire', gradientUnits: 'userSpaceOnUse', x1: 40, y1: 40, x2: 440, y2: 380},
          h('stop', {className: 'w1'}), h('stop', {className: 'w2', offset: .5}), h('stop', {className: 'w3', offset: 1}))),
        h('g', {stroke: 'url(#wire)', strokeWidth: 2.5, strokeLinecap: 'round'}, spots.map(([id, [x, y]]) =>
          h('path', {key: id, pathLength: 1, d: Math.abs(x - 240) > 20 ? `M${x} ${y}Q${x} ${(y + 210) >> 1} 240 210` : `M${x} ${y}V210`})))),
      spots.map(([id, [x, y]]) => h(Tile, {key: id, c: connectors[id], px: 72, style: {left: `${(x / 4.8).toFixed(1)}%`, top: `${(y / 4.2).toFixed(1)}%`}})),
      h('span', {className: 'hub'}, 'Muse')));
};

const ThemeMenu = ({themes}) => h('div', {id: 'themes', popover: 'auto', role: 'dialog', 'aria-label': 'Theme'},
  h('div', {className: 'modes', role: 'group', 'aria-label': 'Light or dark'},
    [['', 'Auto'], ['light', 'Light'], ['dark', 'Dark']].map(([value, label]) =>
      h(ToggleButton, {key: value, label, isPressed: !value, 'data-mode-choice': value}, label))),
  h('div', {className: 'looks', role: 'group', 'aria-label': 'Theme'},
    themes.map(t => h(ToggleButton, {key: t.slug, label: t.name, isPressed: t.slug === 'muse', 'data-theme-choice': t.slug, 'data-only': t.only,
      icon: h('span', {className: 'swatch', style: {background: `linear-gradient(135deg, ${t.body} 50%, ${t.accent} 50%)`}})}, t.name))));

const Details = () => h(Dialog, {isOpen: false, onOpenChange: noop, width: 560, maxHeight: 'calc(100dvh - 32px)', padding: 0, 'aria-labelledby': 'sheet-title'},
  h(Layout, {
    height: 'auto',
    content: h(LayoutContent, {padding: 0},
      h('div', {className: 'sheet'},
        h('div', {className: 'close'}, h(IconButton, {label: 'Close', variant: 'ghost', size: 'lg', icon: h(Icon, {icon: 'close'})})),
        h('div', {className: 'sheet-top'}, h('span', {className: 'tile'}),
          h('div', null, h(Heading, {level: 2, id: 'sheet-title', tabIndex: -1}), h(Text, {as: 'p', display: 'block', 'data-f': 'does'}))),
        h(MetadataList, {label: {position: 'top'}},
          h(MetadataListItem, {label: 'Permissions'}, h('span', {'data-f': 'scope'})),
          h(MetadataListItem, {label: 'You’ll need'}, h('span', {'data-f': 'need'})),
          h(MetadataListItem, {label: 'Good to know'}, h('span', {'data-f': 'note'}))),
        h('section', {className: 'prompt', 'aria-labelledby': 'prompt-title'},
          h(Heading, {level: 3, id: 'prompt-title'}, 'Setup prompt'),
          h(Text, {as: 'p', display: 'block', color: 'secondary', className: 'swap'}, 'Swap the parts in <brackets> for your own details.'),
          h('div', {className: 'text', 'data-f': 'prompt', tabIndex: 0})),
        h('p', {className: 'source'}, h(Link, {href: '#', target: '_blank', rel: 'noopener', hasUnderline: true}, 'Check the source')),
        h('p', {className: 'fail', role: 'status', hidden: true}, 'Your browser blocked copying. Select the prompt above and copy it.'))),
    footer: h(LayoutFooter, {padding: 0},
      h('p', {className: 'paste', hidden: true}, 'Open in Muse also copies the prompt. If the chat is empty, paste it in.'),
      h('div', {className: 'actions'},
        h(Button, {label: 'Open in Muse', variant: 'primary', size: 'lg', href: '#', target: '_blank', rel: 'noopener', 'data-act': 'open'}),
        h(Button, {label: 'Copy prompt', size: 'lg', 'data-act': 'copy'}),
        h(Button, {label: 'Share', size: 'lg', 'data-act': 'share'}))),
  }));

const STEPS = [
  ['Pick a connector', 'See what it does and what you’ll need before you start.'],
  ['Send the prompt to Muse', 'Open it in Muse, or copy it and paste it in.'],
  ['Add your key in the secure form', 'Muse checks that it works. Never paste a key into a chat.'],
];

export const Page = ({connectors, official, themes, repo}) => h(React.Fragment, null,
  h('header', {className: 'top wrap'},
    h('a', {className: 'brand', href: './'}, h('img', {src: 'favicon.svg', alt: '', width: 36, height: 36}), h('span', null, 'Muse Custom Connectors')),
    h('nav', null, h('a', {href: '#how'}, 'How it works'), h(IconButton, {label: 'GitHub repository', variant: 'ghost', size: 'lg', href: repo, icon: githubMark}),
      h(Button, {label: 'Theme', icon: halfMoon, size: 'lg', popoverTarget: 'themes'}))),
  h(ThemeMenu, {themes}),
  h('main', null,
    h(Hero, {connectors, repo}),
    h('section', {className: 'wrap', id: 'connectors', 'aria-labelledby': 'connectors-title'},
      h('div', {className: 'bar'},
        h(Heading, {level: 2, id: 'connectors-title'}, 'Connectors'),
        h('div', {className: 'search', hidden: true},
          h(TextInput, {label: 'Search connectors', isLabelHidden: true, type: 'search', startIcon: 'search', size: 'lg', placeholder: 'Search apps or photos…', autoComplete: 'off', value: '', onChange: noop}))),
      h('div', {className: 'tabs', role: 'tablist', 'aria-label': 'Connector type'},
        h('button', {type: 'button', role: 'tab', 'aria-selected': 'true', 'data-tab': 'community'}, `Community (${Object.keys(connectors).length})`),
        h('button', {type: 'button', role: 'tab', 'aria-selected': 'false', 'data-tab': 'official'}, `Official (${official.connectors.length})`)),
      h(List, {className: 'list', 'data-panel': 'community'}, Object.entries(connectors).map(([id, c]) =>
        h(ListItem, {key: id, href: `#${id}`, 'data-text': c.text, label: c.title, description: h('span', null, c.does, ' ', h('span', {className: 'pill pill-sm'}, c.scope)), startContent: h(Tile, {c, px: 56})}))),
      h('div', {'data-panel': 'official', hidden: true},
        h(Text, {as: 'p', display: 'block', color: 'secondary', className: 'official-note'},
          'Apps Muse already supports officially. Tap Connect to open Muse and start connecting, or find them in Muse under Settings, then Connectors. Availability varies by country and account.'),
        h('ul', {className: 'list official-list'}, official.connectors.map(c =>
          h('li', {key: c.name, 'data-text': `${c.name} ${c.category} ${c.does}`.toLowerCase()},
            h(Tile, {c: {logo: c.logo, size: '80%', tile: c.logo ? '#fff' : ['#d9f5ef', '#dfe8ff', '#eae2ff', '#ffe1f3'][[...c.name].reduce((n, ch) => n + ch.codePointAt(0), 0) % 4], title: c.name}, px: 56}),
            h('span', null, h('span', {className: 'official-name'}, c.name), h('span', {className: 'official-does'}, c.does)),
            h('a', {className: 'pill pill-action', href: `https://muse.ai/chat?prompt=${encodeURIComponent(`Connect my ${c.name} account`)}`}, 'Connect'))))),
      h('p', {className: 'none', role: 'status', hidden: true}, 'Nothing matches that. Try an app name, or ',
        h(Link, {href: `${repo}/issues/new?template=connector-request.yml`, target: '_blank', rel: 'noopener', hasUnderline: true}, 'request it on GitHub'), '.')),
    h('section', {className: 'wrap how', id: 'how'},
      h(Heading, {level: 2}, 'How it works'),
      h('ol', null, STEPS.map(([title, text]) => h('li', {key: title}, h(Heading, {level: 3}, title), h(Text, {as: 'p', display: 'block', color: 'secondary'}, text)))))),
  h('footer', {className: 'wrap'}, h(Text, {as: 'p', display: 'block', color: 'secondary', type: 'supporting'},
    'Independent community project, not affiliated with Meta or the apps shown. Logos belong to their owners. Meta doesn’t review custom connectors, so check each one before you install it.')),
  h(Details));
