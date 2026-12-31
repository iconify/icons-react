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
		"content": `<style>.i60epny0h {
  d: path("M12 3a9 9 0 0 1 9 9");
}

.mb9n3_-ii {
  stroke-opacity: 0.4;
  d: path("M20.02 16.086A9 9 0 1 1 7.913 3.98");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="mb9n3_-ii"/><path class="i60epny0h"/></g>`,
		"fallback": "coolicons:spinner-ring-duocolor-round",
	});
}

export default Component;
