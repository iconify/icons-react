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

.snvsslg2b {
  stroke-opacity: 0.4;
  d: path("m19 15l-3 3h4l-3 3");
}

.ya6zi33oa {
  d: path("M12.537 21H4V10l8-7l7.699 6.737");
}
</style><g class="nrj6p8qat"><path class="snvsslg2b"/><path class="ya6zi33oa"/></g>`,
		"fallback": "coolicons:house-zap-corner-duocolor-sharp",
	});
}

export default Component;
