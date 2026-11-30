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
		"content": `<style>.gdzi54ouv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 14H8C9.1046 14 10 14.8954 10 16V19C10 20.1046 9.1046 21 8 21H5C3.8954 21 3 20.1046 3 19V16C3 14.8954 3.8954 14 5 14ZM12.2426 11.7574L16.4 7.6M13 7H16.5C16.7761 7 17 7.2239 17 7.5V11M3 6C3 4.3431 4.3431 3 6 3M10.5 3H13.5M18 3C19.6569 3 21 4.3431 21 6M21 10.5V13.5M21 18C21 19.6569 19.6569 21 18 21");
}
</style><path class="gdzi54ouv"/>`,
		"fallback": "keyline-icons:scaling",
	});
}

export default Component;
