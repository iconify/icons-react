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

.ngjs2nstg {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 8V6h2v2m-2 0h2M7 5h1m8 0h1M8 15h.01M16 15h.01M12 18H6a2 2 0 0 1-2-2v-3.528a2 2 0 0 1 .211-.894l1.236-2.472A2 2 0 0 1 7.237 8h9.527a2 2 0 0 1 1.789 1.106l1.236 2.472a2 2 0 0 1 .211.894V16a2 2 0 0 1-2 2zm-6 0h2v2H6Zm10 0h2v2h-2ZM3 12h18");
}

.rtikuoh1p {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16 18H8v2H6v-2a2 2 0 0 1-2-2v-3.528c0-.31.072-.617.211-.894l1.236-2.472A2 2 0 0 1 7.236 8h9.528a2 2 0 0 1 1.789 1.106l1.236 2.472c.139.277.211.584.211.894V16a2 2 0 0 1-2 2v2h-2Z");
}
</style><g class="ft5dv1b6b"><path class="rtikuoh1p"/><path class="ngjs2nstg"/></g>`,
		"fallback": "coolicons:police-car-duotone",
	});
}

export default Component;
