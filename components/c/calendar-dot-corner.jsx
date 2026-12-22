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
		"content": `<style>.lvzsj7cft {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.291 21H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4.071M4 9h16M8 3v2m8-2v2m-1 13a3 3 0 1 0 6 0a3 3 0 0 0-6 0");
}
</style><path class="lvzsj7cft"/>`,
		"fallback": "coolicons:calendar-dot-corner",
	});
}

export default Component;
