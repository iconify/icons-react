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
		"content": `<style>.dio1l6b5t {
  stroke-opacity: 0.4;
  d: path("M12 13V9");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.w-kv2jb1n {
  d: path("M6 19a8.485 8.485 0 1 1 12 0");
}
</style><g class="nrj6p8qat"><path class="dio1l6b5t"/><path class="w-kv2jb1n"/></g>`,
		"fallback": "coolicons:gauge-medium-duocolor-round",
	});
}

export default Component;
