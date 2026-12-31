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

.jwnegzbyx {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 8a3 3 0 0 1 3 3v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4h3a4 4 0 0 1 8 0");
}

.zudqvh6-c {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M18 8a3 3 0 0 1 3 3v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4h3m-3 4v2m0 4l-1 2m11-2l1 2M10 8a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4 0h.01");
}
</style><g class="ft5dv1b6b"><path class="jwnegzbyx"/><path class="zudqvh6-c"/></g>`,
		"fallback": "coolicons:projector-duotone-round",
	});
}

export default Component;
