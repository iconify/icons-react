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
		"content": `<style>.or4s_eu8y {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 11C15.2091 11 17 9.2091 17 7C17 4.7909 15.2091 3 13 3L5 3L5 21L14 21C16.7614 21 19 18.7614 19 16C19 13.2386 16.7614 11 14 11L5 11");
}
</style><path class="or4s_eu8y"/>`,
		"fallback": "keyline-icons:bold-sharp-two-tone",
	});
}

export default Component;
