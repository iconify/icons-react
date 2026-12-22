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
		"content": `<style>.bds3fc_5k {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M17 3a4 4 0 0 1 4 4v4.537h-.985a3.99 3.99 0 0 0-4.659.463a3.85 3.85 0 0 0-1.122 1.635a1 1 0 0 1-.599.599A4 4 0 0 0 11 18v.011c0 .703.185 1.393.537 2.001V21H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm4 15c-1.01.004-2.996 1.99-3 3c-.004-1.01-1.99-2.996-3-3c1.01-.004 2.996-1.99 3-3c.004 1.01 1.99 2.996 3 3");
}

.d2-1mlb2y {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.537 21H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v4.537M3 16l3-3a2.83 2.83 0 0 1 4 0l2 2q.073.072.153.133M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m6 7c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="bds3fc_5k"/><path class="d2-1mlb2y"/></g>`,
		"fallback": "coolicons:image-sparkle-corner-duotone-round",
	});
}

export default Component;
