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
		"content": `<style>.eta18sb8g {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6c-1.005.002-2.998 1.995-3 3c-.002-1.005-1.995-2.998-3-3c1.005-.002 2.998-1.995 3-3c.002 1.005 1.995 2.998 3 3m1.358 7.988a1 1 0 0 1-.445.593a4.01 4.01 0 0 0-1.378 5.43V21H3V11h12l-1.642 2.985Z");
}

.ft5dv1b6b {
  fill: none;
}

.ubpu7bcnx {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 21H3V11h12m-6 0V9m-2 6v2m4-2v2M9 3c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3m6 15h6m-3-3v6");
}
</style><g class="ft5dv1b6b"><path class="eta18sb8g"/><path class="ubpu7bcnx"/></g>`,
		"fallback": "coolicons:agent-plus-corner-duotone-sharp",
	});
}

export default Component;
