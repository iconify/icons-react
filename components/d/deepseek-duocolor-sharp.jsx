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
		"content": `<style>.e0v4kccuf {
  d: path("M3 13.3c0-3.5 2.4-5.7 5.5-5.7c2 0 3.5.4 4.7.4c1.4 0 2.4-.4 2.8-1.4c.3-1-.4-2.2-1.3-3.1C16.6 5 19 5.9 21 3.7c-.3 2.6-1.5 4.5-2.6 5.5c1.7 1.4 2.6 3.2 2.6 5.1c0 3.2-2.4 5.1-5.7 5.5c-1.49.18-3.3.2-4.8.2C6 20 3 17.4 3 13.3m9.5-2.3h.01");
}

.f9mmvgbyt {
  stroke-opacity: 0.4;
  d: path("M3 13.3c3.5 0 7.5.6 9.9 2.7c1.3 1.15 2 2.4 2.4 3.8");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="f9mmvgbyt"/><path class="e0v4kccuf"/></g>`,
		"fallback": "coolicons:deepseek-duocolor-sharp",
	});
}

export default Component;
