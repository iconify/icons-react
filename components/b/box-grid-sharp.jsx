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
		"content": `<style>.x3aj-acqj {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 2L22 6.8477L22 17.1523L12 22L2 17.1523L2 6.8477L12 2ZM2 6.8477L12 12L22 6.8477M12 12L12 22M2 12L12 17L22 12M7 4.4239L17 9.4239L17 19.5761M17 4.4239L7 9.4239L7 19.5761");
}
</style><path class="x3aj-acqj"/>`,
		"fallback": "keyline-icons:box-grid-sharp",
	});
}

export default Component;
