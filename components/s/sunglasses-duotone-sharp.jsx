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

.m_phljdle {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 8h18l-1 8h-5l-1.5-6h-3L9 16H4Z");
}

.rn-1iurnr {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 8h8l-2 8H4zm18 0h-8l2 8h5zM11 8h2M4 9h16M4 10h16");
}
</style><g class="ft5dv1b6b"><path class="m_phljdle"/><path class="rn-1iurnr"/></g>`,
		"fallback": "coolicons:sunglasses-duotone-sharp",
	});
}

export default Component;
