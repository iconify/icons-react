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
		"content": `<style>.a_4-eor7d {
  stroke-opacity: 0.4;
  d: path("M12 13c-1-2-4-2-4 0s4 4 4 4s4-2 4-4s-3-2-4 0");
}

.b62ka9byt {
  d: path("M5 11a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4Zm3-4a4 4 0 1 1 8 0");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="a_4-eor7d"/><path class="b62ka9byt"/></g>`,
		"fallback": "coolicons:shopping-bag-heart-duocolor-round",
	});
}

export default Component;
