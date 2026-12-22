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
		"content": `<style>.d_zy74_ce {
  stroke-opacity: 0.4;
  d: path("m3 15l1 6l1-3l1 3l1-6m3 6v-4c0-1.1.9-2 2-2s2 .9 2 2v4m-4-2h4m3-4l2 6l2-6");
}

.fmdfjbcbb {
  d: path("M5 11V3h8m6 6v2m-6-8l6 6m-6-6v6h6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="d_zy74_ce"/><path class="fmdfjbcbb"/></g>`,
		"fallback": "coolicons:file-wav-duocolor-sharp",
	});
}

export default Component;
