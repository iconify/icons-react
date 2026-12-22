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

.g4r98i2dy {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 19H3V5h18v7M3 9h18M7 15h4m5 1l4 4m0-4l-4 4");
}

.kqh9c3uoq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 12.12a4 4 0 0 0-1-.12h-3.985A4 4 0 0 0 12 16.019V19H3V5h18Z");
}
</style><g class="ft5dv1b6b"><path class="kqh9c3uoq"/><path class="g4r98i2dy"/></g>`,
		"fallback": "coolicons:credit-card-close-corner-duotone-sharp",
	});
}

export default Component;
