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
		"content": `<style>.fio1ofjep {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16 4a2.828 2.828 0 1 1 4 4a2.828 2.828 0 1 1-4-4");
}

.ft5dv1b6b {
  fill: none;
}

.y7oxyevpb {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m3 18l2.232-2.232A2.88 2.88 0 0 1 9 15.5a2.18 2.18 0 0 0 3.214-.685L16 8m0-4a2.828 2.828 0 1 1 4 4a2.828 2.828 0 0 1-4-4");
}
</style><g class="ft5dv1b6b"><path class="fio1ofjep"/><path class="y7oxyevpb"/></g>`,
		"fallback": "coolicons:chart-sparkline-duotone-round",
	});
}

export default Component;
