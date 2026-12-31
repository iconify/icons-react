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
		"content": `<style>.ez97pegmj {
  d: path("M5 7h14v14H5Zm3 0a4 4 0 1 1 8 0");
}

.jdf5k2bjp {
  stroke-opacity: 0.4;
  d: path("M9 14h6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="jdf5k2bjp"/><path class="ez97pegmj"/></g>`,
		"fallback": "coolicons:shopping-bag-minus-duocolor-sharp",
	});
}

export default Component;
