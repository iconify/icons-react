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
		"content": `<style>.jyvetzb3e {
  d: path("M3 5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm5-2v18");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.v9mv5ibup {
  stroke-opacity: 0.4;
  d: path("m17 10l2-2l2 2m-4 4l2 2l2-2");
}
</style><g class="nrj6p8qat"><path class="v9mv5ibup"/><path class="jyvetzb3e"/></g>`,
		"fallback": "coolicons:elevator-duocolor",
	});
}

export default Component;
