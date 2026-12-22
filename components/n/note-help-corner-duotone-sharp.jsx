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

.q2p_ue_yn {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 10.083h-.963A6.002 6.002 0 0 0 12 15.936c-.015.53.081 1.058.281 1.549l.001.002l.916 2.293l-.696-.696l-.209.209L13 20H4V4h16Z");
}

.w-70fvb0w {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 20H4V4h16v6.083M16 16a2 2 0 1 1 2 2m0 3h.01");
}
</style><g class="ft5dv1b6b"><path class="q2p_ue_yn"/><path class="w-70fvb0w"/></g>`,
		"fallback": "coolicons:note-help-corner-duotone-sharp",
	});
}

export default Component;
