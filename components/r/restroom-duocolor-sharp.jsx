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

.ob-tnns4p {
  stroke-opacity: 0.4;
  d: path("M5 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m10 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}

.vp4t_900i {
  d: path("M3 10h8v3H9v8H5v-8H3zm13 0h2l3 8h-2v3h-4v-3h-2z");
}
</style><g class="nrj6p8qat"><path class="ob-tnns4p"/><path class="vp4t_900i"/></g>`,
		"fallback": "coolicons:restroom-duocolor-sharp",
	});
}

export default Component;
