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
		"content": `<style>.i_6wj2b2h {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.693 20.79C6.734 18.728 3 14.831 3 10a7 7 0 1 1 14 0q0 .599-.074 1.177M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9m10 6.3l.9 1.8l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3Z");
}
</style><path class="i_6wj2b2h"/>`,
		"fallback": "coolicons:map-pin-star-corner-sharp",
	});
}

export default Component;
