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
		"content": `<style>.j_psw1y4g {
  d: path("M3 3h18v18H3Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.r4-dakbxy {
  stroke-opacity: 0.4;
  d: path("M12 7a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2m0-10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2");
}
</style><g class="nrj6p8qat"><path class="r4-dakbxy"/><path class="j_psw1y4g"/></g>`,
		"fallback": "coolicons:square-number-0-duocolor-sharp",
	});
}

export default Component;
