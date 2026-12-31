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
		"content": `<style>.i7gug6bcz {
  stroke-opacity: 0.4;
  d: path("M3 12h3m12 0h3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rka5hxldy {
  d: path("m8 8l8 8l-4 4V4l4 4l-8 8");
}
</style><g class="nrj6p8qat"><path class="i7gug6bcz"/><path class="rka5hxldy"/></g>`,
		"fallback": "coolicons:bluetooth-connected-duocolor-sharp",
	});
}

export default Component;
