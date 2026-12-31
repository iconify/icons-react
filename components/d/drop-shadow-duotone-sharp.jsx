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

.ok2an2bfx {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 3h14v14H3Z");
}

.qcgp1azel {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3h14v14H3Zm14 4h4v14H7v-4m0 1h10a1 1 0 0 0 1-1V7M7 19h11a1 1 0 0 0 1-1V7M7.5 20H19a1 1 0 0 0 1-1V7.5");
}
</style><g class="ft5dv1b6b"><path class="ok2an2bfx"/><path class="qcgp1azel"/></g>`,
		"fallback": "coolicons:drop-shadow-duotone-sharp",
	});
}

export default Component;
