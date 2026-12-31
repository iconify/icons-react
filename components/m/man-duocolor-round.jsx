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

.y3a1ui32e {
  d: path("M14 15v5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-5H9a1 1 0 0 1-1-1v-1.5a2.5 2.5 0 0 1 2.5-2.5h3a2.5 2.5 0 0 1 2.5 2.5V14a1 1 0 0 1-1 1z");
}

.zlwqkrb4e {
  stroke-opacity: 0.4;
  d: path("M10 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}
</style><g class="nrj6p8qat"><path class="zlwqkrb4e"/><path class="y3a1ui32e"/></g>`,
		"fallback": "coolicons:man-duocolor-round",
	});
}

export default Component;
