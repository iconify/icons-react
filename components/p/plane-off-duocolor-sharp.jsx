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
		"content": `<style>.lmxlbqbeq {
  stroke-opacity: 0.4;
  d: path("m3 2l19 19");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.x86ykt-gb {
  d: path("m14 7l2-2c2-2 3-2 4-1s1 2-1 4l-2 2m.333 6.333L18 19l-2 2l-4-6l-3 2v3l-1 1l-2-3l-3-2l1-1h3l2-3l-6-4l2-2l2.667.667");
}
</style><g class="nrj6p8qat"><path class="lmxlbqbeq"/><path class="x86ykt-gb"/></g>`,
		"fallback": "coolicons:plane-off-duocolor-sharp",
	});
}

export default Component;
