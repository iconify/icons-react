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
		"content": `<style>.fp0nn6boi {
  d: path("M3 4c3 5 7 8.5 12 10c3 .8 6 1 6 3v3h-7c-2.5-2.5-5-7-11-7Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pyv_rkbgm {
  stroke-opacity: 0.4;
  d: path("M3 13v7");
}
</style><g class="nrj6p8qat"><path class="pyv_rkbgm"/><path class="fp0nn6boi"/></g>`,
		"fallback": "coolicons:high-heel-duocolor-sharp",
	});
}

export default Component;
