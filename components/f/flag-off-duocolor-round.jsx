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
		"content": `<style>.kqwv9qbdv {
  d: path("M5.435 3.435q-.7.2-1.435.565v11c5.22-2.61 8.926 1.592 13.753.753M20 12V4c-3 1.5-5.5.75-8 0");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qifld7tzw {
  stroke-opacity: 0.4;
  d: path("M4 15v6M4 2l16 16");
}
</style><g class="nrj6p8qat"><path class="qifld7tzw"/><path class="kqwv9qbdv"/></g>`,
		"fallback": "coolicons:flag-off-duocolor-round",
	});
}

export default Component;
