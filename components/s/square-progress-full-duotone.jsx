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

.iaz6g4bth {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm4 7a5 5 0 1 0 10 0a5 5 0 0 0-10 0");
}

.tqq3xt6cq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 17a5 5 0 1 1 .001-10.001A5 5 0 0 1 12 17");
}
</style><g class="ft5dv1b6b"><path class="tqq3xt6cq"/><path class="iaz6g4bth"/></g>`,
		"fallback": "coolicons:square-progress-full-duotone",
	});
}

export default Component;
