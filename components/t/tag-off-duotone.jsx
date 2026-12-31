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

.x67vi-b8l {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m8 16l-3-3c-.64-.64-1-1.36-1-2V6a2 2 0 0 1 2-2h5c.64 0 1.36.36 2 1l3 3m3 3a1.414 1.414 0 0 1 0 2l-6 6a1.414 1.414 0 0 1-2 0M8 9a1 1 0 1 0 2 0a1 1 0 0 0-2 0M2 22L22 2");
}

.yfc071zvr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m16 8l-8 8l-3-3c-.527-.528-1-1.227-1-2V6a2.003 2.003 0 0 1 2-2h5c.773 0 1.472.473 2 1Z");
}
</style><g class="ft5dv1b6b"><path class="yfc071zvr"/><path class="x67vi-b8l"/></g>`,
		"fallback": "coolicons:tag-off-duotone",
	});
}

export default Component;
