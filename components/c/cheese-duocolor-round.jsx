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

.qsrmafban {
  stroke-opacity: 0.4;
  d: path("M12 10c0 5.33 5 5.33 5 0");
}

.r3a0tlb6v {
  d: path("m3 10l12-6a6 6 0 0 1 6 6v8a2 2 0 0 1-2 2h-7a3 3 0 0 0-6 0H5a2 2 0 0 1-2-2zm0 0h18");
}
</style><g class="nrj6p8qat"><path class="qsrmafban"/><path class="r3a0tlb6v"/></g>`,
		"fallback": "coolicons:cheese-duocolor-round",
	});
}

export default Component;
