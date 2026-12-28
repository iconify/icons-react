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
		"content": `<style>.q5-o1tb3w {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 11L3 15C6.3137 15 9 17.6863 9 21L21 21L21 3L13.8209 3L3 11ZM3 11L21 11M10.5 15L15.5 15");
}
</style><path class="q5-o1tb3w"/>`,
		"fallback": "keyline-icons:car-door-rear-sharp",
	});
}

export default Component;
