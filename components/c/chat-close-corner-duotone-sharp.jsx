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
		"content": `<style>.ewt0izihf {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 17H7l-4 4V3h18v9m-5 4l4 4m0-4l-4 4");
}

.ft5dv1b6b {
  fill: none;
}

.o084xsy5v {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16.015 12A4 4 0 0 0 12 16.019V17H7l-4 4V3h18v9.12a4 4 0 0 0-1-.12Z");
}
</style><g class="ft5dv1b6b"><path class="o084xsy5v"/><path class="ewt0izihf"/></g>`,
		"fallback": "coolicons:chat-close-corner-duotone-sharp",
	});
}

export default Component;
