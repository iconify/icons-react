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
		"content": `<style>.b24i2e9uj {
  stroke-opacity: 0.4;
  d: path("m10 8l4 4m0-4l-4 4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.wkt6dcbza {
  d: path("M12 4h6v16l-6-4l-6 4V4z");
}
</style><g class="nrj6p8qat"><path class="b24i2e9uj"/><path class="wkt6dcbza"/></g>`,
		"fallback": "coolicons:bookmark-close-duocolor-sharp",
	});
}

export default Component;
