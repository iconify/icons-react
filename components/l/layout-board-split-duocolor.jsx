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
		"content": `<style>.bb1yabc9f {
  stroke-opacity: 0.4;
  d: path("M12 4v16m-8-8h8m0-3h8m-8 6h8");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.t942pmkvk {
  d: path("M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z");
}
</style><g class="nrj6p8qat"><path class="bb1yabc9f"/><path class="t942pmkvk"/></g>`,
		"fallback": "coolicons:layout-board-split-duocolor",
	});
}

export default Component;
