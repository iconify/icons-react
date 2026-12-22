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
		"content": `<style>.fmdfjbcbb {
  d: path("M5 11V3h8m6 6v2m-6-8l6 6m-6-6v6h6");
}

.kv2m8hbgj {
  stroke-opacity: 0.4;
  d: path("m3 15l4 6m0-6l-4 6m7-6v6h4m7-6h-2c-2.667 0-2.667 3 0 3s2.667 3 0 3h-2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="kv2m8hbgj"/><path class="fmdfjbcbb"/></g>`,
		"fallback": "coolicons:file-xls-duocolor-sharp",
	});
}

export default Component;
