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
		"content": `<style>.cnumgiwlh {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9.716 3.716a4 4 0 0 1 5.112.456a4 4 0 0 1 .456 5.112Zm-1.54 4.46l2.648 2.648a4.02 4.02 0 0 1-2.648-2.648M18 21H6a6 6 0 1 1 12 0");
}

.ft5dv1b6b {
  fill: none;
}

.nut6v3bph {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M15.284 9.284a4 4 0 0 0-5.568-5.568M6 21a6 6 0 1 1 12 0M2 2l20 20");
}
</style><g class="ft5dv1b6b"><path class="cnumgiwlh"/><path class="nut6v3bph"/></g>`,
		"fallback": "coolicons:user-off-duotone-round",
	});
}

export default Component;
