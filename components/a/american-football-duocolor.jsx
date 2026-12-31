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

.wcbaynb_a {
  d: path("M14 3h5a2 2 0 0 1 2 2v5c0 6.075-4.925 11-11 11H5a2 2 0 0 1-2-2v-5C3 7.925 7.925 3 14 3m0 0l7 7M3 14l7 7");
}

.x_vlxob_w {
  stroke-opacity: 0.4;
  d: path("m9 15l6-6m-6 3l3 3m0-6l3 3");
}
</style><g class="nrj6p8qat"><path class="x_vlxob_w"/><path class="wcbaynb_a"/></g>`,
		"fallback": "coolicons:american-football-duocolor",
	});
}

export default Component;
