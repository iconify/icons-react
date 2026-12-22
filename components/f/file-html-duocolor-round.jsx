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
		"content": `<style>.aauuejnfo {
  stroke-opacity: 0.4;
  d: path("M3 15v6m3-6v6m-3-3h3m3-3h2m-1 0v6m4 0v-6c1 3 2 3 3 0v6m3-6v6h1");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.t-7gy78_d {
  d: path("M5 11V7a4 4 0 0 1 4-4h4m6 6v2m-6-8l6 6m-6-6v4a2 2 0 0 0 2 2h4");
}
</style><g class="nrj6p8qat"><path class="aauuejnfo"/><path class="t-7gy78_d"/></g>`,
		"fallback": "coolicons:file-html-duocolor-round",
	});
}

export default Component;
