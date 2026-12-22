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
		"content": `<style>.gilwoj1ah {
  stroke-opacity: 0.4;
  d: path("M12 3v9");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.t07bogbbq {
  d: path("M12 20H6a1.236 1.236 0 0 1-1.106-1.789l2.553-5.105A2 2 0 0 1 9.237 12h5.527a2 2 0 0 1 1.789 1.106l2.553 5.105A1.236 1.236 0 0 1 18 20zm-2 0v-3m4 3v-3");
}
</style><g class="nrj6p8qat"><path class="gilwoj1ah"/><path class="t07bogbbq"/></g>`,
		"fallback": "coolicons:broom-duocolor-round",
	});
}

export default Component;
