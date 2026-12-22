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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.uttyj_yxy {
  stroke-opacity: 0.4;
  d: path("m9 12l3 6l3-6m-8 6h10");
}

.w8rrd3zhb {
  d: path("M6 21L9.897 9.308A2 2 0 0 0 10 8.675V5.828a2 2 0 0 1 .586-1.414L11 4a1.414 1.414 0 0 1 2 0l.414.414A2 2 0 0 1 14 5.828v2.847a2 2 0 0 0 .103.633L18 21M4 12v-1a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1");
}
</style><g class="nrj6p8qat"><path class="uttyj_yxy"/><path class="w8rrd3zhb"/></g>`,
		"fallback": "coolicons:transmission-tower-duocolor",
	});
}

export default Component;
