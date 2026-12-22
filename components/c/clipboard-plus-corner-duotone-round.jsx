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

.gz1pwbbve {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9 21a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2.12c-2-.516-4.064.573-4.766 2.515a1 1 0 0 1-.599.599a4.01 4.01 0 0 0-2.1 5.778V21Z");
}

.vk3y30b3k {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 5a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h2.535M19 11V9a4 4 0 0 0-4-4M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2m0 13h6m-3-3v6");
}
</style><g class="ft5dv1b6b"><path class="gz1pwbbve"/><path class="vk3y30b3k"/></g>`,
		"fallback": "coolicons:clipboard-plus-corner-duotone-round",
	});
}

export default Component;
