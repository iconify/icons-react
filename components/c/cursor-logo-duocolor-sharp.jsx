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
		"content": `<style>.l7jugczmf {
  d: path("m12 3l7.794 4.5v9L12 21l-7.794-4.5v-9Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.vuw2wmb2n {
  stroke-opacity: 0.4;
  d: path("M4.206 7.5h15.588L12 21m0 0v-9L4.206 7.5");
}
</style><g class="nrj6p8qat"><path class="vuw2wmb2n"/><path class="l7jugczmf"/></g>`,
		"fallback": "coolicons:cursor-logo-duocolor-sharp",
	});
}

export default Component;
