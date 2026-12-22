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
		"content": `<style>.bt-vp9ygo {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.128 20H4V4h16v7.128M18 15c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3");
}

.ft5dv1b6b {
  fill: none;
}

.vhioqy9ms {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 4v7.128h-.977a4 4 0 0 0-4.789 2.507a1 1 0 0 1-.599.599A4 4 0 0 0 11 18v.011q-.003.515.128 1.013V20H4V4Zm1 14c-1.01.004-2.996 1.99-3 3c-.004-1.01-1.99-2.996-3-3c1.01-.004 2.996-1.99 3-3c.004 1.01 1.99 2.996 3 3");
}
</style><g class="ft5dv1b6b"><path class="vhioqy9ms"/><path class="bt-vp9ygo"/></g>`,
		"fallback": "coolicons:note-sparkle-corner-duotone-sharp",
	});
}

export default Component;
