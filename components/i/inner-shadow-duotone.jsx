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

.tc5_l-7ox {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm17.732-1H5a1 1 0 0 0-1 1v15.732M21 5H6a1 1 0 0 0-1 1v15M21 6H7.5A1.5 1.5 0 0 0 6 7.5V21M21 7H9a2 2 0 0 0-2 2v12");
}

.vh7tgfzyy {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2");
}
</style><g class="ft5dv1b6b"><path class="vh7tgfzyy"/><path class="tc5_l-7ox"/></g>`,
		"fallback": "coolicons:inner-shadow-duotone",
	});
}

export default Component;
