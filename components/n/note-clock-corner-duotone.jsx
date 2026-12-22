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

.t8dlf3k-b {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 18V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4.247A8.01 8.01 0 0 0 10.247 20H6a2 2 0 0 1-2-2");
}

.vxabvmbdw {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.063 20H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4.064M14 18a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4-1v1h1");
}
</style><g class="ft5dv1b6b"><path class="t8dlf3k-b"/><path class="vxabvmbdw"/></g>`,
		"fallback": "coolicons:note-clock-corner-duotone",
	});
}

export default Component;
