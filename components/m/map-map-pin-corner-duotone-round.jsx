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
		"content": `<style>.b-_zmyb4d {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m15 6l2-1c1.838-.919 4 .162 4 2v2.675M9 3l6 3M9 18l-2 1c-1.838.919-4-.162-4-2V8c0-1.226.774-2.387 2-3l4-2m6 3v3.071M9 3v15m8 3c-1.5-1-3-3-3-5a3 3 0 0 1 6 0c0 2-1.5 4-3 5m0-5h.01");
}

.ft5dv1b6b {
  fill: none;
}

.ib-5iwwug {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M7 19c-1.838.919-4-.162-4-2V8c.001-1.305.863-2.431 2-3l4-2v15ZM17 5c1.838-.919 4 .162 4 2v2.675h-.987a7 7 0 0 0-4.054-.604H15V6Zm0 16c-1.579-1.055-2.998-3.044-3-5a3 3 0 1 1 6 0c-.002 1.956-1.421 3.945-3 5");
}
</style><g class="ft5dv1b6b"><path class="ib-5iwwug"/><path class="b-_zmyb4d"/></g>`,
		"fallback": "coolicons:map-map-pin-corner-duotone-round",
	});
}

export default Component;
