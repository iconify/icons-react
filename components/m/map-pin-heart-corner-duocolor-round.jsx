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
		"content": `<style>.ch26unbae {
  stroke-opacity: 0.4;
  d: path("M18 16.75c-.75-1.5-3-1.5-3 0s3 3 3 3s3-1.5 3-3s-2.25-1.5-3 0");
}

.lvigplqkj {
  d: path("M11.762 19.669c-.601.51-1.199.956-1.762 1.331c-3-2-7-6-7-11a7 7 0 1 1 14 0c0 .501-.04 1-.115 1.471M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="ch26unbae"/><path class="lvigplqkj"/></g>`,
		"fallback": "coolicons:map-pin-heart-corner-duocolor-round",
	});
}

export default Component;
