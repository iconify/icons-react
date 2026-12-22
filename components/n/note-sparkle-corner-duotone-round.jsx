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

.nsylp8bba {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.128 20H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v3.128M18 15c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3");
}

.qo3rd4mdb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M11 18v.011q-.003.515.128 1.013V20H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v3.128h-.977a4 4 0 0 0-4.789 2.507a1 1 0 0 1-.599.599A4 4 0 0 0 11 18m10 0c-1.01.004-2.996 1.99-3 3c-.004-1.01-1.99-2.996-3-3c1.01-.004 2.996-1.99 3-3c.004 1.01 1.99 2.996 3 3");
}
</style><g class="ft5dv1b6b"><path class="qo3rd4mdb"/><path class="nsylp8bba"/></g>`,
		"fallback": "coolicons:note-sparkle-corner-duotone-round",
	});
}

export default Component;
