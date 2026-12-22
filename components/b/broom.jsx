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
		"content": `<style>.kjdnwybcn {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 20H5a.618.618 0 0 1-.553-.894l3.277-6.553A1 1 0 0 1 8.618 12h6.764a1 1 0 0 1 .894.553l3.277 6.553A.618.618 0 0 1 19 20zm-2 0v-3m4 3v-3M12 3v9");
}
</style><path class="kjdnwybcn"/>`,
		"fallback": "coolicons:broom",
	});
}

export default Component;
