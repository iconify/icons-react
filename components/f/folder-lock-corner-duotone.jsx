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
		"content": `<style>.co8jh2hmf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 6a2 2 0 0 1 2 2v2.343h-.981a5.99 5.99 0 0 0-6.387 1.535a5.9 5.9 0 0 0-1.486 2.775a1 1 0 0 1-.17.369A5 5 0 0 0 11 18v2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5l2 2Z");
}

.ft5dv1b6b {
  fill: none;
}

.ftymd7bgc {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v2.343M15 18a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1Zm1-1v-1a2 2 0 1 1 4 0v1");
}
</style><g class="ft5dv1b6b"><path class="co8jh2hmf"/><path class="ftymd7bgc"/></g>`,
		"fallback": "coolicons:folder-lock-corner-duotone",
	});
}

export default Component;
