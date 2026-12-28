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
		"content": `<style>.k0pq66bsx {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3L21 3L21 21L3 21ZM8 8L16 8L16 16L8 16ZM3 3L8 8M21 3L16 8M21 21L16 16M3 21L8 16");
}
</style><path class="k0pq66bsx"/>`,
		"fallback": "keyline-icons:square-inset-sharp",
	});
}

export default Component;
