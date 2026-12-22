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
		"content": `<style>.fl316rudu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9 13V5a2 2 0 1 1 4 0v3h2a2 2 0 0 1 2 2v1l2-2a2 2 0 0 1 2 2v5a5 5 0 0 1-5 5h-4c-.763 0-1.479-.48-2-1l-6-6c-1.997-2.003.997-4.997 3-3Z");
}

.ft5dv1b6b {
  fill: none;
}

.hf48cwbpq {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 13V5a2 2 0 1 1 4 0v5a2 2 0 1 1 4 0v1a2 2 0 1 1 4 0v5a5 5 0 0 1-5 5h-4c-.64 0-1.36-.36-2-1l-6-6c-2-2 1-5 3-3zm4-3v3m4-2v2M5 5L3 3m14 2l2-2");
}
</style><g class="ft5dv1b6b"><path class="fl316rudu"/><path class="hf48cwbpq"/></g>`,
		"fallback": "coolicons:hand-pointer-click-duotone-sharp",
	});
}

export default Component;
