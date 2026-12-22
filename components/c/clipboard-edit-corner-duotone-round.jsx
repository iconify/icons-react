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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.kb6_hha8p {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M11.168 15.168A4 4 0 0 0 10 18v3H9a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v1.12a4 4 0 0 0-3.832 1.048ZM14 18l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21h-3Z");
}

.tjdsq-5ux {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 5a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h1m9-11V9a4 4 0 0 0-4-4M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2m-1 16v-3l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21z");
}
</style><g class="ft5dv1b6b"><path class="kb6_hha8p"/><path class="tjdsq-5ux"/></g>`,
		"fallback": "coolicons:clipboard-edit-corner-duotone-round",
	});
}

export default Component;
