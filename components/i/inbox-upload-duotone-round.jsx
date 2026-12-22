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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.j2_-gbe8u {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 13h3c1.041 0 2.236.237 3 1s1.959 1 3 1s2.236-.237 3-1s1.959-1 3-1h3v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z");
}

.k93llvboi {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 13h3c1.28 0 2.36.36 3 1s1.72 1 3 1s2.36-.36 3-1s1.72-1 3-1h3v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zm2-6l-2 6m16-6l2 6m-6-7l-3-3l-3 3m3-3v8");
}
</style><g class="ft5dv1b6b"><path class="j2_-gbe8u"/><path class="k93llvboi"/></g>`,
		"fallback": "coolicons:inbox-upload-duotone-round",
	});
}

export default Component;
