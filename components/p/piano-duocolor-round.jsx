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
		"content": `<style>.bx2dh9bkw {
  d: path("M3 9a6 6 0 0 1 6-6c5 0 4.5 7 9 7a3 3 0 0 1 3 3v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zm0 5h18");
}

.he0rscblt {
  stroke-opacity: 0.4;
  d: path("M8 14v3m4-3v3m4-3v3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="he0rscblt"/><path class="bx2dh9bkw"/></g>`,
		"fallback": "coolicons:piano-duocolor-round",
	});
}

export default Component;
