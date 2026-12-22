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
		"content": `<style>.iehwmxb4z {
  stroke-opacity: 0.4;
  d: path("m9 8l3 3l3-3m-3 3V3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ts4j05b2k {
  d: path("M3 13h5l2 2h4l2-2h5v8H3zm2-6l-2 6m16-6l2 6");
}
</style><g class="nrj6p8qat"><path class="iehwmxb4z"/><path class="ts4j05b2k"/></g>`,
		"fallback": "coolicons:inbox-download-duocolor-sharp",
	});
}

export default Component;
