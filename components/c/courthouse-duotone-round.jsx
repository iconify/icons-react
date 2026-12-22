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

.k5b5p7bji {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 7H5c-.458 0-.591-.626-.172-.812l5.547-2.466a4 4 0 0 1 3.25 0l5.547 2.466c.42.186.286.812-.172.812zM5 21v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M3 21h18M7 7v10m5-10v10m5-10v10");
}

.zsc41zbsb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 7H5a.424.424 0 0 1-.172-.812l5.547-2.466a4 4 0 0 1 3.25 0l5.547 2.466A.423.423 0 0 1 19 7M5 21v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3Z");
}
</style><g class="ft5dv1b6b"><path class="zsc41zbsb"/><path class="k5b5p7bji"/></g>`,
		"fallback": "coolicons:courthouse-duotone-round",
	});
}

export default Component;
