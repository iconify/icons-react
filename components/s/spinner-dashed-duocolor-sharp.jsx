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
		"content": `<style>.nbgiprb0m {
  stroke-opacity: 0.4;
  d: path("M19.281 17.29a9 9 0 0 1-1.99 1.991m-3.883 1.608a9 9 0 0 1-2.816 0M6.71 19.281a9 9 0 0 1-1.991-1.99M3.11 13.407a9 9 0 0 1 0-2.816M4.719 6.71a9 9 0 0 1 1.99-1.991");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rak_x3bnl {
  d: path("M10.592 3.11A9 9 0 0 1 20.89 13.409");
}
</style><g class="nrj6p8qat"><path class="nbgiprb0m"/><path class="rak_x3bnl"/></g>`,
		"fallback": "coolicons:spinner-dashed-duocolor-sharp",
	});
}

export default Component;
