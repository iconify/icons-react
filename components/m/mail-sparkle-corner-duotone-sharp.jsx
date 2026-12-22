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

.p_l781j3w {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H3V5h18v6.537M3 5l6 6h6l6-6m-3 10c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3");
}

.sdzf2sbbz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18.205 11h-.41a4 4 0 0 0-3.561 2.635a1 1 0 0 1-.599.599A4 4 0 0 0 11 18v.011c-.001.333.039.666.121.989H3V5h18v6.537h-.985a4 4 0 0 0-1.81-.537M21 18c-1.01.004-2.996 1.99-3 3c-.004-1.01-1.99-2.996-3-3c1.01-.004 2.996-1.99 3-3c.004 1.01 1.99 2.996 3 3");
}
</style><g class="ft5dv1b6b"><path class="sdzf2sbbz"/><path class="p_l781j3w"/></g>`,
		"fallback": "coolicons:mail-sparkle-corner-duotone-sharp",
	});
}

export default Component;
