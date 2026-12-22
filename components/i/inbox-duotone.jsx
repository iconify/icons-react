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
		"content": `<style>.adckmbb0z {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m3 12l2-6c.5-1.5 1-2 2-2h10c1 0 1.5.5 2 2l2 6v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0h4c.64 0 1.36.36 2 1s1.36 1 2 1h2c.64 0 1.36-.36 2-1s1.36-1 2-1h4");
}

.ey1qfkzfo {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 12h4c.763 0 1.479.48 2 1s1.237 1 2 1h2c.763 0 1.479-.48 2-1s1.237-1 2-1h4v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="ey1qfkzfo"/><path class="adckmbb0z"/></g>`,
		"fallback": "coolicons:inbox-duotone",
	});
}

export default Component;
