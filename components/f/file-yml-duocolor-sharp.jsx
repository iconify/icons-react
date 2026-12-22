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

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.u7c1do4-u {
  stroke-opacity: 0.4;
  d: path("m3 15l2 3l2-3m-2 3v3m5 0v-6l2 3l2-3v6m3-6v6h4");
}
</style><g class="nrj6p8qat"><path class="u7c1do4-u"/><path class="fmdfjbcbb"/></g>`,
		"fallback": "coolicons:file-yml-duocolor-sharp",
	});
}

export default Component;
