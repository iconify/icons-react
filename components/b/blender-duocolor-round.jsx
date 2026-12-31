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
		"content": `<style>.b2k6_s9yg {
  d: path("M18 14h-8L8.392 5.961A1.64 1.64 0 0 1 10 4h8a1.64 1.64 0 0 1 1.608 1.961zm-9 2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2Zm5 2h.01M13 4V3h2v1");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oxt-vxb9b {
  stroke-opacity: 0.4;
  d: path("M9 9H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4");
}
</style><g class="nrj6p8qat"><path class="oxt-vxb9b"/><path class="b2k6_s9yg"/></g>`,
		"fallback": "coolicons:blender-duocolor-round",
	});
}

export default Component;
