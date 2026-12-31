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
		"content": `<style>.n-ycpp9kb {
  d: path("M16 11a6.708 6.708 0 1 1-3-3l2-2l3 3Zm-9 3a3 3 0 0 1 3-3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.wpqtoh2yh {
  stroke-opacity: 0.4;
  d: path("M16.5 7.5L19 5V3h2");
}
</style><g class="nrj6p8qat"><path class="wpqtoh2yh"/><path class="n-ycpp9kb"/></g>`,
		"fallback": "coolicons:bomb-duocolor-sharp",
	});
}

export default Component;
