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
		"content": `<style>.f5lmig99n {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M11.535 20H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v5h-5a4.001 4.001 0 0 0-3.465 6.011Z");
}

.ft5dv1b6b {
  fill: none;
}

.hs8a10bzv {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 20H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v5m-5 4h6");
}
</style><g class="ft5dv1b6b"><path class="f5lmig99n"/><path class="hs8a10bzv"/></g>`,
		"fallback": "coolicons:note-minus-corner-duotone-round",
	});
}

export default Component;
