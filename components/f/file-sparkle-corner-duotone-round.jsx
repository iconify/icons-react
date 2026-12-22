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

.lr3az7b7f {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 11.122a4 4 0 0 0-4.766 2.513a1 1 0 0 1-.599.599A4 4 0 0 0 11 18v.011c0 .703.185 1.393.537 2.001V21H9a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h4l6 6ZM15 8h2l-4-4v2a2.003 2.003 0 0 0 2 2m6 10c-1.01.004-2.996 1.99-3 3c-.004-1.01-1.99-2.996-3-3c1.01-.004 2.996-1.99 3-3c.004 1.01 1.99 2.996 3 3");
}

.oh991vbgn {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h2.537M19 11V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m-1 6c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3");
}
</style><g class="ft5dv1b6b"><path class="lr3az7b7f"/><path class="oh991vbgn"/></g>`,
		"fallback": "coolicons:file-sparkle-corner-duotone-round",
	});
}

export default Component;
