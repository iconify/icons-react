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
		"content": `<style>.cj6qpiaxe {
  d: path("M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 7.767-5.736");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.x0vahgbxq {
  stroke-opacity: 0.4;
  d: path("m17 16l-1-1h-1v1a5 5 0 0 0 5 5h1v-1l-1-1");
}
</style><g class="nrj6p8qat"><path class="x0vahgbxq"/><path class="cj6qpiaxe"/></g>`,
		"fallback": "coolicons:user-phone-corner-duocolor-round",
	});
}

export default Component;
