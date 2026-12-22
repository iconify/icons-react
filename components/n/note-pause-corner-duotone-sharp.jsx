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

.nob2737fc {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 20H4V4h16v7m-4 4v6m4-6v6");
}

.pxvr49nkd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 11h-4a4 4 0 0 0-4 4v5H4V4h16Z");
}
</style><g class="ft5dv1b6b"><path class="pxvr49nkd"/><path class="nob2737fc"/></g>`,
		"fallback": "coolicons:note-pause-corner-duotone-sharp",
	});
}

export default Component;
