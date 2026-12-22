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

.tm0d3sbmw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 5v4.019h-3.897c-.076-.008-.153-.019-.23-.019h-3.081A3.986 3.986 0 0 0 9 13v.889a11.06 11.06 0 0 0 1.835 6.13c.107.164.164.355.165.551V21H4V5Zm-7 8h2.667l.889 2.222l-1.334 1.334l2.222 2.222l1.334-1.334l2.222.889V21h-.889A7.11 7.11 0 0 1 13 13.889Z");
}

.ux0fustfw {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.829 21H4V5h16v4.019M4 9h16M8 3v2m8-2v2m-3 8.889V13h2.667l.889 2.222l-1.334 1.334l2.222 2.222l1.334-1.334l2.222.89V21h-.889A7.11 7.11 0 0 1 13 13.889");
}
</style><g class="ft5dv1b6b"><path class="tm0d3sbmw"/><path class="ux0fustfw"/></g>`,
		"fallback": "coolicons:calendar-phone-corner-duotone-sharp",
	});
}

export default Component;
