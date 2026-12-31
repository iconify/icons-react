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
		"content": `<style>.bid72hbao {
  stroke-opacity: 0.4;
  d: path("M6 9v3h4m0-3v6m4-6v6m4-6l-3 3l3 3m-4-3h1");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.yd5yxj9_b {
  d: path("M3 9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z");
}
</style><g class="nrj6p8qat"><path class="bid72hbao"/><path class="yd5yxj9_b"/></g>`,
		"fallback": "coolicons:badge-4k-duocolor-round",
	});
}

export default Component;
