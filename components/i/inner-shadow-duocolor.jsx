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
		"content": `<style>.d59be9sai {
  d: path("M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z");
}

.i9bl5abck {
  stroke-opacity: 0.4;
  d: path("M20.732 4H5a1 1 0 0 0-1 1v15.732M21 5H6a1 1 0 0 0-1 1v15M21 6H7.5A1.5 1.5 0 0 0 6 7.5V21M21 7H9a2 2 0 0 0-2 2v12");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="i9bl5abck"/><path class="d59be9sai"/></g>`,
		"fallback": "coolicons:inner-shadow-duocolor",
	});
}

export default Component;
