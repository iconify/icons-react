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

.qlv0vibdh {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m16 8l-8 8l-4-4V4h8Z");
}

.vc0p6sbrv {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m8 16l-4-4V4h8l4 4m3 3l1 1l-8 8l-1-1M8 9a1 1 0 1 0 2 0a1 1 0 0 0-2 0M2 22L22 2");
}
</style><g class="ft5dv1b6b"><path class="qlv0vibdh"/><path class="vc0p6sbrv"/></g>`,
		"fallback": "coolicons:tag-off-duotone-sharp",
	});
}

export default Component;
