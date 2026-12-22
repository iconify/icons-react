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
		"content": `<style>.zgo8tebcv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.063 20H4V4h16v6.064M14 18a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4-1v1h1");
}
</style><path class="zgo8tebcv"/>`,
		"fallback": "coolicons:note-clock-corner-sharp",
	});
}

export default Component;
