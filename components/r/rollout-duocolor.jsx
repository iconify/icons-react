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

.oh02nfp7r {
  d: path("M3 20h4a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h4a1 1 0 0 0 1-1V9a1 1 0 0 1 1-1h6");
}

.oknyk4ths {
  stroke-opacity: 0.4;
  d: path("m18 5l3 3l-3 3");
}
</style><g class="nrj6p8qat"><path class="oknyk4ths"/><path class="oh02nfp7r"/></g>`,
		"fallback": "coolicons:rollout-duocolor",
	});
}

export default Component;
