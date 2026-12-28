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
		"content": `<style>.fd-d1-3pd {
  fill: currentColor;
  d: path("M4.2813 18.2723C2.2811 16.5722 1 14.1813 1 11.5C1 10.9477 1.4477 10.5 2 10.5L10 10.5C10.4589 10.5 10.8589 10.8123 10.9701 11.2575C11.2371 12.3253 11.6839 13.131 12.2638 13.6633C12.8277 14.181 13.5807 14.5 14.6 14.5L20.8233 14.5C21.3756 14.5 21.8233 14.9477 21.8233 15.5C21.8233 15.688 21.7703 15.8722 21.6704 16.0315C19.7232 19.1349 15.9844 20.9999 12 21C9.0115 21 6.2794 19.9707 4.2813 18.2723Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.jzldaenvu {
  stroke-opacity: 0.4;
  d: path("M4.5656 3.3297L5.5 6L2 11.5M5.5 6L10 11.5M19.4344 3.3297L18.5 6L14.4 11.5L22 11.5M18.5 6L22 11.5C21.9999 12.8952 21.5958 14.269 20.8233 15.5");
}
</style><g class="gp_8x1bzb"><path class="jzldaenvu"/><path class="fd-d1-3pd"/></g>`,
		"fallback": "keyline-icons:hammock-sharp-duotone",
	});
}

export default Component;
