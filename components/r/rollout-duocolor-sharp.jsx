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

.oknyk4ths {
  stroke-opacity: 0.4;
  d: path("m18 5l3 3l-3 3");
}

.sey94sufy {
  d: path("M3 20h5v-6h6V8h7");
}
</style><g class="nrj6p8qat"><path class="oknyk4ths"/><path class="sey94sufy"/></g>`,
		"fallback": "coolicons:rollout-duocolor-sharp",
	});
}

export default Component;
