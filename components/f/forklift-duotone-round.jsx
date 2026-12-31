import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ekg0jabch {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M6 11V6a2 2 0 0 1 2-2h.839a2 2 0 0 1 1.737 1.008L14 11v7a2 2 0 1 0-4 0H7a2 2 0 1 0-4 0v-5a2 2 0 0 1 2-2Zm-3 7h1a1 1 0 0 0 2 0h1a2 2 0 1 1-4 0m7 0h1a1 1 0 0 0 2 0h1a2 2 0 1 1-4 0");
}

.ft5dv1b6b {
  fill: none;
}

.qhy_7dp4z {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 18v-5a2 2 0 0 1 2-2h9v7m-7 0h3m-4-7V6a2 2 0 0 1 2-2h.84a2 2 0 0 1 1.736 1.008L14 11M3 18a2 2 0 1 0 4 0a2 2 0 0 0-4 0m7 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0m8-14v14a2 2 0 0 0 2 2h1m-7-9h4");
}
</style><g class="ft5dv1b6b"><path class="ekg0jabch"/><path class="qhy_7dp4z"/></g>`,
		"fallback": "coolicons:forklift-duotone-round",
	});
}

export default Component;
