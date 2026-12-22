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
		"content": `<style>.a4gwuabep {
  d: path("M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.xq6edhnei {
  stroke-opacity: 0.4;
  d: path("M12 12c-.5-1.5-1.5-3-3-3a2 2 0 1 0 0 4c1.5 0 2.5-.5 3-1m0 0c.5-1.5 1.5-3 3-3a2 2 0 1 1 0 4c-1.5 0-2.5-.5-3-1m-3 3l3-3l3 3");
}
</style><g class="nrj6p8qat"><path class="xq6edhnei"/><path class="a4gwuabep"/></g>`,
		"fallback": "coolicons:gift-card-duocolor",
	});
}

export default Component;
