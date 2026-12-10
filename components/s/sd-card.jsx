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
		"content": `<style>.fbzktf8_d {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3.5858 6.4142L7.4142 2.5858C7.7893 2.2107 8.298 2 8.8284 2L19 2C20.1046 2 21 2.8954 21 4L21 20C21 21.1046 20.1046 22 19 22L5 22C3.8954 22 3 21.1046 3 20L3 7.8284C3 7.298 3.2107 6.7893 3.5858 6.4142ZM9 7L9 11M13 7L13 11M17 7L17 11");
}
</style><path class="fbzktf8_d"/>`,
		"fallback": "keyline-icons:sd-card",
	});
}

export default Component;
