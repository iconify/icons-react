import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.bbpfkd-8o {
  stroke-width: var(--svg-stroke-width--0-4px, 0.4px);
}

.ep3b8_bie {
  fill: var(--svg-color--fff, #fff);
  d: path("M0 .56h343v75H0z");
}

.gv3-qlbtd {
  fill: var(--svg-color--90c037, #90c037);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.j40y_tcgg {
  fill: var(--svg-color--90c037, #90c037);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.lh5y_obcs {
  d: path("M16.98 14.87c-1.04-.5-2.33-.36-3.64.38a7 7 0 0 0-2.85 3.06c-1.2 2.54-.4 5.45 1.8 6.48a4 4 0 0 0 1.66.38q.88 0 1.8-.4a5.5 5.5 0 0 0 2.69-2.7a7 7 0 0 0 .3-5.09c-.36-1-.97-1.74-1.76-2.11");
}

.q055x9m9u {
  fill: var(--svg-color--c7fe62, #c7fe62);
  d: path("M22.73 11.15c.1-.76-.06-1.61-.4-2.36q-.39-.8-1.06-1.32a4 4 0 0 0-.56-.34a4 4 0 0 0-.62-.22a3.5 3.5 0 0 0-1.68 0c-.8.2-1.56.62-2.1 1.16c-1.11 1.15-2.4 2.16-3.61 3.22c-1.32 1.16-2.65 2.32-3.75 3.7c-2.18 2.72-3.07 6.43-1.5 9.71a7 7 0 0 0 .7 1.17q.61.8 1.45 1.36a7.6 7.6 0 0 0 4.42 1.45a7 7 0 0 0 1.34-.18c3.54-.84 5.87-3.86 6.62-7.26c.37-1.72.44-3.49.52-5.24c.06-1.61.04-3.25.23-4.85m-4.3 10.92a5.5 5.5 0 0 1-2.69 2.7q-.9.4-1.79.4c-.89 0-1.14-.13-1.66-.38c-2.2-1.03-3-3.94-1.8-6.49a7 7 0 0 1 2.85-3.05c1.3-.74 2.6-.87 3.64-.38q1.21.58 1.76 2.12a7 7 0 0 1-.3 5.08z");
}

.xqf81m2aq {
  fill: var(--svg-color--127920, #127920);
  d: path("M25.75 4.6a4.6 4.6 0 0 0-2.11-2.18a5 5 0 0 0-.81-.3a4.6 4.6 0 0 0-2.21.03c-1.04.25-2.03.8-2.73 1.52c-1 1.03-2.12 2-3.2 2.92l-1.33 1.14a38 38 0 0 0-4.73 4.7C5.59 16.23 4.85 21 6.68 24.89a9 9 0 0 0 .9 1.5a10 10 0 0 0 3.38 2.64a8.5 8.5 0 0 0 3.83.97h.28a9 9 0 0 0 1.74-.25c4.16-1.01 7.4-4.59 8.47-9.35l.06-.26c.42-2.08.52-4.23.62-6.3v-.07l.06-1.77c.04-1.42.08-2.9.26-4.3a6 6 0 0 0-.52-3.1zm-3.77 16.63c-.75 3.4-3.08 6.43-6.62 7.27q-.66.15-1.34.18a7.6 7.6 0 0 1-5.87-2.81a7 7 0 0 1-.7-1.17c-1.57-3.28-.68-7 1.5-9.72c1.1-1.37 2.43-2.53 3.75-3.69c1.2-1.06 2.5-2.07 3.62-3.22c.53-.54 1.3-.97 2.09-1.15a3.5 3.5 0 0 1 2.3.21q.3.15.56.34q.68.53 1.05 1.32c.35.74.5 1.6.41 2.36c-.19 1.6-.17 3.24-.23 4.84a30 30 0 0 1-.53 5.24z");
}
</style><defs><clipPath id="SVGALa4JjiV"><path class="ep3b8_bie"/></clipPath></defs><path class="gv3-qlbtd"/><path class="j40y_tcgg"/><g clip-path="url(#SVGALa4JjiV)" transform="matrix(.75 0 0 .75 10.17 7.4)" class="bbpfkd-8o"><path class="xqf81m2aq"/><path class="q055x9m9u"/><path class="lh5y_obcs"/></g>`,
		"fallback": "vscode-icons:folder-type-arangodb-opened",
	});
}

export default Component;
