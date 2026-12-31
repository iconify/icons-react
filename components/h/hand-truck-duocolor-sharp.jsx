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
		"content": `<style>.fcios9xod {
  stroke-opacity: 0.4;
  d: path("m13.34 13.85l7.491-2.809l-2.809-7.49l-7.49 2.809z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.y-hgl0bre {
  d: path("M3 3h2l5.298 14.127m2.575 1.17l7.49-2.808M9 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}
</style><g class="nrj6p8qat"><path class="fcios9xod"/><path class="y-hgl0bre"/></g>`,
		"fallback": "coolicons:hand-truck-duocolor-sharp",
	});
}

export default Component;
