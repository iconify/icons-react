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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oofm5gbdx {
  stroke-opacity: 0.4;
  d: path("M16 3a4 4 0 1 1-8 0");
}

.w1qvshjci {
  d: path("M8 3L7 8l2 4l-5 9h16l-5-9l2-4l-1-5m-7 9h6");
}
</style><g class="nrj6p8qat"><path class="oofm5gbdx"/><path class="w1qvshjci"/></g>`,
		"fallback": "coolicons:dress-duocolor-sharp",
	});
}

export default Component;
