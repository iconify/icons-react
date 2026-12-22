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
		"content": `<style>.k_ii9ob9p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 20H6a1.236 1.236 0 0 1-1.106-1.789l2.553-5.105A2 2 0 0 1 9.237 12h5.527a2 2 0 0 1 1.789 1.106l2.553 5.105A1.236 1.236 0 0 1 18 20zm-2 0v-3m4 3v-3M12 3v9");
}
</style><path class="k_ii9ob9p"/>`,
		"fallback": "coolicons:broom-round",
	});
}

export default Component;
