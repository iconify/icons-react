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
		"content": `<style>.rsv16bb8a {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 16V6C4 5.4477 4.2239 4.9477 4.5858 4.5858M9.6569 4H18C19.1046 4 20 4.8954 20 6V14.3431M20 20H4C2.8954 20 2 19.1046 2 18V16.5C2 16.2239 2.2239 16 2.5 16H16M2 2L22 22");
}
</style><path class="rsv16bb8a"/>`,
		"fallback": "keyline-icons:laptop-off",
	});
}

export default Component;
