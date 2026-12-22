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
		"content": `<style>.bk8aqg2_m {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.127 20H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v3.127M21 18l-3-3l-3 3m3-3v6");
}

.ft5dv1b6b {
  fill: none;
}

.ggaieubjh {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M17.988 11c-1.058 0-2.072.42-2.82 1.168l-3 3a4 4 0 0 0-1.041 3.857V20H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v3.127h-.974A4 4 0 0 0 18.018 11Z");
}
</style><g class="ft5dv1b6b"><path class="ggaieubjh"/><path class="bk8aqg2_m"/></g>`,
		"fallback": "coolicons:note-upload-corner-duotone-round",
	});
}

export default Component;
