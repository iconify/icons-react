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
		"content": `<style>.nqgpzcc1x {
  d: path("M10 4V3H3v7h1m16 4h1v7h-7v-1");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.td_zdjspi {
  stroke-opacity: 0.4;
  d: path("M8 8h8v8H8Z");
}
</style><g class="nrj6p8qat"><path class="td_zdjspi"/><path class="nqgpzcc1x"/></g>`,
		"fallback": "coolicons:bring-to-front-duocolor-sharp",
	});
}

export default Component;
