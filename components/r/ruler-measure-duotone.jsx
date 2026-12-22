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
		"content": `<style>.ezks1ibvx {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 14a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm3-2v3m4-3v2m4-2v2m4-2v3M3 4v4m0-2h18m0-2v4");
}

.ft5dv1b6b {
  fill: none;
}

.hxy3yy5vy {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 12h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2");
}
</style><g class="ft5dv1b6b"><path class="hxy3yy5vy"/><path class="ezks1ibvx"/></g>`,
		"fallback": "coolicons:ruler-measure-duotone",
	});
}

export default Component;
