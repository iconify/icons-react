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
		"content": `<style>.cufp-fa7l {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 13.2a2 2 0 1 0 4 0a2 2 0 0 0-4 0m.268-1L9 11.2L10 4h3v7.468m.732.732l1.5-.598l5.735 4.466l-1.5 2.598L13 14.932m-1 .268l-.232 1.598l-6.735 2.734l-1.5-2.598L10 13.2");
}

.dddchfbpk {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M10.268 12.2L9 11.2L10 4h3v7.468c.304.175.557.428.732.732l1.5-.598l5.735 4.466l-1.5 2.598L13 14.932a2 2 0 0 1-1 .268l-.232 1.598l-6.735 2.734l-1.5-2.598L10 13.2c0-.351.092-.696.268-1");
}

.ft5dv1b6b {
  fill: none;
}
</style><g class="ft5dv1b6b"><path class="dddchfbpk"/><path class="cufp-fa7l"/></g>`,
		"fallback": "coolicons:propeller-duotone-sharp",
	});
}

export default Component;
