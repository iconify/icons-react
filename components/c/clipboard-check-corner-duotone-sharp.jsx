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

.hw3ia4bwr {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 5H5v16h6.536M19 12.128V5h-4M9 5V3h6v2M9 5v2h6V5m0 13l2 2l4-4");
}

.x3ec-i8mq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 12.128h-1v.323h1v.079a4 4 0 0 0-.832.638l-.812.812a1 1 0 0 1-1.036.237a4.007 4.007 0 0 0-4.784 5.794V21H5V5h14Z");
}
</style><g class="ft5dv1b6b"><path class="x3ec-i8mq"/><path class="hw3ia4bwr"/></g>`,
		"fallback": "coolicons:clipboard-check-corner-duotone-sharp",
	});
}

export default Component;
