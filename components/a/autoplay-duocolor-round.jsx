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
		"content": `<style>.apvejyl3s {
  stroke-opacity: 0.4;
  d: path("M10 12V9c0-.427.476-.682.832-.445l4.336 2.89a.667.667 0 0 1 0 1.11l-4.336 2.89A.535.535 0 0 1 10 15z");
}

.e9i-mpbsf {
  d: path("M20 16a8.944 8.944 0 1 1 0-8m-4 0h4V4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="apvejyl3s"/><path class="e9i-mpbsf"/></g>`,
		"fallback": "coolicons:autoplay-duocolor-round",
	});
}

export default Component;
