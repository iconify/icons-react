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
		"content": `<style>.evemabu_a {
  cx: 21px;
  cy: 21px;
  r: 10px;
  fill: var(--svg-color--e5e5e5, #e5e5e5);
}

.lj7d--byd {
  d: path("M29.92 19.7a9 9 0 0 0-6.16-7.28a9 9 0 0 0-1.87-.4A23 23 0 0 0 20.4 12l-.27.03a9 9 0 0 0-6.47 3.73a9 9 0 0 0-1.59 3.93A7 7 0 0 0 12 21a7 7 0 0 0 .08 1.31a9 9 0 0 0 6.16 7.27a10 10 0 0 0 1.9.4a17 17 0 0 0 1.72 0a9 9 0 0 0 3.24-.95q.22-.1.17-.12c-.05-.02-.68-.9-1.47-1.96L22.36 25l-1.8-2.67l-1.81-2.67c-.01 0-.02 1.19-.02 2.64a21 21 0 0 1-.04 2.7a.3.3 0 0 1-.15.16c-.06.03-.1.03-.37.03h-.3l-.08-.05a.3.3 0 0 1-.12-.13l-.04-.08v-7.05l.06-.07l.13-.11c.07-.04.1-.04.4-.04c.36 0 .42.01.5.12c.03.02 1 1.5 2.18 3.27l3.55 5.38l1.43 2.15l.07-.04a9 9 0 0 0 1.85-1.63a9 9 0 0 0 2.12-4.6A7 7 0 0 0 30 21a7 7 0 0 0-.08-1.3m-5.63 1.18v3.17l-.56-.86l-.56-.85v-2.3c0-1.49 0-2.33.02-2.37a.4.4 0 0 1 .17-.22c.07-.04.1-.04.38-.04c.26 0 .3 0 .36.04a.4.4 0 0 1 .18.2z");
}

.of_frvb8m {
  fill: var(--svg-color--dcb67a, #dcb67a);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.tpo-93bpo {
  fill: var(--svg-color--dcb67a, #dcb67a);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="tpo-93bpo"/><path class="of_frvb8m"/><g transform="translate(-1.15 -1.15)"><circle class="evemabu_a"/><path class="lj7d--byd"/></g>`,
		"fallback": "vscode-icons:folder-type-next-opened",
	});
}

export default Component;
