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
		"content": `<style>.i4h7m4y7n {
  fill: currentColor;
  d: path("M18.75 12.09a3.006 3.006 0 0 0-3.678 2.233a1 1 0 0 1-.749.749a3.01 3.01 0 0 0-2.233 3.678a1 1 0 0 1-.953 1.25A9 9 0 0 1 2.166 9.278A8.998 8.998 0 0 1 20 11.137a1 1 0 0 1-1.25.953M15 10.993A1 1 0 0 0 14 10h-2V7a1 1 0 0 0-2 0v4a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1ZM19 17h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0Z");
}
</style><path class="i4h7m4y7n"/>`,
		"fallback": "coolicons:clock-plus-fill-round",
	});
}

export default Component;
