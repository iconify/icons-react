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
		"content": `<style>.c0un_8b_l {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 17H7l-4 4V3h18v7.343M16 16a2 2 0 1 1 2 2m0 3h.01");
}

.ft5dv1b6b {
  fill: none;
}

.lgnahldgr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m7 17l-4 4V3h18v7.343h-.982a6.01 6.01 0 0 0-7.55 3.32c-.439 1.025-.63 2.245-.347 3.337Z");
}
</style><g class="ft5dv1b6b"><path class="lgnahldgr"/><path class="c0un_8b_l"/></g>`,
		"fallback": "coolicons:chat-help-corner-duotone-sharp",
	});
}

export default Component;
