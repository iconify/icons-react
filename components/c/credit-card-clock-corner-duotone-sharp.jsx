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
		"content": `<style>.atluyhbgy {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 19H3V5h18v4.015M3 9h18M7 15h3.25M14 18a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4-1v1h1");
}

.ft5dv1b6b {
  fill: none;
}

.v9swvfzft {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m21 9.015l-1 .005l-3.769 1.171A8.006 8.006 0 0 0 10.056 19H3V5h18Z");
}
</style><g class="ft5dv1b6b"><path class="v9swvfzft"/><path class="atluyhbgy"/></g>`,
		"fallback": "coolicons:credit-card-clock-corner-duotone-sharp",
	});
}

export default Component;
