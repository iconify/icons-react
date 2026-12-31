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
		"content": `<style>.d19cvk_7j {
  stroke-opacity: 0.4;
  d: path("M9 9H4V4h6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zqyh0wbod {
  d: path("M8 4h12l-2 10h-8zm1 10h10v7H9Zm5 4h.01M13 4V3h2v1");
}
</style><g class="nrj6p8qat"><path class="d19cvk_7j"/><path class="zqyh0wbod"/></g>`,
		"fallback": "coolicons:blender-duocolor-sharp",
	});
}

export default Component;
