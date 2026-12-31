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
		"content": `<style>.jp0baob-m {
  d: path("M4 5h16v16H4Zm4-2v2m8-2v2M4 9h16");
}

.lo3rxg4wz {
  stroke-opacity: 0.4;
  d: path("m12 12l1 2l2.333.333L13.667 16L14 18l-2-1l-2 1l.333-2l-1.666-1.667L11 14Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="lo3rxg4wz"/><path class="jp0baob-m"/></g>`,
		"fallback": "coolicons:calendar-star-duocolor-sharp",
	});
}

export default Component;
