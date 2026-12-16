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
		"content": `<style>.c2v9d_b_h {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6 3L2 7L6 11M18 3L22 7L18 11M2 18L6 18M12 18L22 18M9 15C10.6569 15 12 16.3431 12 18C12 19.6569 10.6569 21 9 21C7.3431 21 6 19.6569 6 18C6 16.3431 7.3431 15 9 15Z");
}
</style><path class="c2v9d_b_h"/>`,
		"fallback": "keyline-icons:code-playhead",
	});
}

export default Component;
