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

.h1ocruk3o {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 11h-4a4 4 0 0 0-2.832 1.168l-3 3A4 4 0 0 0 10 17.988v.03c-.001.331.039.661.12.982H3V5h18Z");
}

.p28n80bqb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 19H3V5h18v6M3 9h18M7 15h4m10 0v3h-7m3-3l-3 3l3 3");
}
</style><g class="ft5dv1b6b"><path class="h1ocruk3o"/><path class="p28n80bqb"/></g>`,
		"fallback": "coolicons:credit-card-return-corner-duotone-sharp",
	});
}

export default Component;
