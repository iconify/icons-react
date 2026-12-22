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
		"content": `<style>.d3mnvlbrc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9 3a4 4 0 1 1 0 8a4 4 0 0 1 0-8M3 21a6 6 0 0 1 8.459-5.474A4 4 0 0 0 11.956 20c.156.185.24.42.239.662q-.002.17.01.338Zm15.9-3.9l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3l.9-1.8Z");
}

.ft5dv1b6b {
  fill: none;
}

.pfv6tr7yp {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 8.465-5.472M18 15.3l.9 1.8l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3Z");
}
</style><g class="ft5dv1b6b"><path class="d3mnvlbrc"/><path class="pfv6tr7yp"/></g>`,
		"fallback": "coolicons:user-star-corner-duotone-round",
	});
}

export default Component;
