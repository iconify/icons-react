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
		"content": `<style>.ng_7rib8y {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 17L13 8.5L7.5 8.5L7.5 11L3 11L3 3L18 3L18 17M2 17L22 17L22 21L2 21ZM5.25 11L5.25 14M18 6L22 6M22 2.5L22 9.5");
}
</style><path class="ng_7rib8y"/>`,
		"fallback": "keyline-icons:sewing-machine-sharp",
	});
}

export default Component;
