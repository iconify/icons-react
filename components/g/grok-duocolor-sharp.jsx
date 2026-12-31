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
		"content": `<style>.fs2umtb5b {
  d: path("M13.955 5.801a6.5 6.5 0 0 0-7.584 9.449C7.171 16.636 4.6 19.4 3 21m7.045-2.801a6.5 6.5 0 0 0 7.584-9.449C16.829 7.364 19.4 4.6 21 3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.phyi98b8u {
  stroke-opacity: 0.4;
  d: path("M9.737 14.263L21 3");
}
</style><g class="nrj6p8qat"><path class="phyi98b8u"/><path class="fs2umtb5b"/></g>`,
		"fallback": "coolicons:grok-duocolor-sharp",
	});
}

export default Component;
