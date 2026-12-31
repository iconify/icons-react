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

.ok0n9gbtg {
  d: path("m8.5 12l3.5 3.5l3.5-3.5L12 8.5zm5 6.5L16 21l5-5l-2.5-2.5zM3 8l2.5 2.5l5-5L8 3zm10.75 5.75L16 16m-5.75-5.75L8 8");
}

.orwakzbxi {
  stroke-opacity: 0.4;
  d: path("M10.25 13.75L8.5 15.5M10 21a7 7 0 0 1-7-7");
}
</style><g class="nrj6p8qat"><path class="orwakzbxi"/><path class="ok0n9gbtg"/></g>`,
		"fallback": "coolicons:satellite-duocolor-sharp",
	});
}

export default Component;
