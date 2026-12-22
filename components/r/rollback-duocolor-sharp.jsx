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

.nwkl24b8e {
  stroke-opacity: 0.4;
  d: path("M6 5L3 8l3 3");
}

.s16n2yv7g {
  d: path("M21 20h-5v-6h-6V8H3");
}
</style><g class="nrj6p8qat"><path class="nwkl24b8e"/><path class="s16n2yv7g"/></g>`,
		"fallback": "coolicons:rollback-duocolor-sharp",
	});
}

export default Component;
