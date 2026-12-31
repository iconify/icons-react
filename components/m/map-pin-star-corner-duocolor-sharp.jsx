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
		"content": `<style>.c1jmj7prc {
  d: path("M9.693 20.79C6.734 18.728 3 14.831 3 10a7 7 0 1 1 14 0q0 .599-.074 1.177M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.z6mu33b_w {
  stroke-opacity: 0.4;
  d: path("m18 15.3l.9 1.8l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3Z");
}
</style><g class="nrj6p8qat"><path class="z6mu33b_w"/><path class="c1jmj7prc"/></g>`,
		"fallback": "coolicons:map-pin-star-corner-duocolor-sharp",
	});
}

export default Component;
