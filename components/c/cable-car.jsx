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
		"content": `<style>.uznm1cc2n {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 7L12 5L22 3M12 5L12 15M8 10L16 10C17.6569 10 19 11.3431 19 13L19 15L19 18C19 19.6569 17.6569 21 16 21L8 21C6.3431 21 5 19.6569 5 18L5 15L5 13C5 11.3431 6.3431 10 8 10ZM5 15L12 15L19 15");
}
</style><path class="uznm1cc2n"/>`,
		"fallback": "keyline-icons:cable-car",
	});
}

export default Component;
