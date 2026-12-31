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

.ul2u96b3d {
  d: path("M9.25 10.5a3.536 3.536 0 1 0-5 5a3.536 3.536 0 0 0 5-5m0 0l7.5-7.5m-2.66 2.66l2.5 2.5M15.5 4.25l2.5 2.5");
}

.v4l8xqbvq {
  stroke-opacity: 0.4;
  d: path("M14 18a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4-1v1h1");
}
</style><g class="nrj6p8qat"><path class="v4l8xqbvq"/><path class="ul2u96b3d"/></g>`,
		"fallback": "coolicons:key-clock-corner-duocolor-sharp",
	});
}

export default Component;
