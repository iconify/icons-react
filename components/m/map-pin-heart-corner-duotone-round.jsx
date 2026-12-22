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
		"content": `<style>.c0g3r7mtk {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.762 19.669c-.601.51-1.199.956-1.762 1.331c-3-2-7-6-7-11a7 7 0 1 1 14 0c0 .501-.04 1-.115 1.471M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9m10 7.75c-.75-1.5-3-1.5-3 0s3 3 3 3s3-1.5 3-3s-2.25-1.5-3 0");
}

.ft5dv1b6b {
  fill: none;
}

.uqogxq2hs {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16.86 11.62h-.641a5.4 5.4 0 0 0-2.055.395c-3.07 1.251-4.015 4.88-2.341 7.602Q10.953 20.363 10 21c-3-2-7-6-7-11a6.999 6.999 0 1 1 14 0a9.5 9.5 0 0 1-.14 1.62M18 19.75s-3-1.5-3-3s2.25-1.5 3 0c.75-1.5 3-1.5 3 0s-3 3-3 3");
}
</style><g class="ft5dv1b6b"><path class="uqogxq2hs"/><path class="c0g3r7mtk"/></g>`,
		"fallback": "coolicons:map-pin-heart-corner-duotone-round",
	});
}

export default Component;
