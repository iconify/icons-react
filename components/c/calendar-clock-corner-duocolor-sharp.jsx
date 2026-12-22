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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.v1s31uvbm {
  d: path("M10.25 21H4V5h16v4M4 9h16M8 3v2m8-2v2");
}

.v4l8xqbvq {
  stroke-opacity: 0.4;
  d: path("M14 18a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4-1v1h1");
}
</style><g class="nrj6p8qat"><path class="v4l8xqbvq"/><path class="v1s31uvbm"/></g>`,
		"fallback": "coolicons:calendar-clock-corner-duocolor-sharp",
	});
}

export default Component;
