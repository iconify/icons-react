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
		"content": `<style>.a5png9b1a {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M15 2L18 2C19.6569 2 21 3.3431 21 5L21 19C21 20.6569 19.6569 22 18 22L10 22C8.3431 22 7 20.6569 7 19L7 12M3 3.5L3 6.5M7 2L7 8M11 3.5L11 6.5M11 14L15 14M11 18L17 18");
}
</style><path class="a5png9b1a"/>`,
		"fallback": "keyline-icons:transcript",
	});
}

export default Component;
