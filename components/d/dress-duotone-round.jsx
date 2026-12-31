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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.j3fkqqgjk {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m8 3l-.865 4.327a2 2 0 0 0 .172 1.287L9 12l-3.057 5.503C5.07 19.073 6.205 21 8 21h8c1.795 0 2.929-1.928 2.057-3.497L15 12l1.693-3.386a2 2 0 0 0 .172-1.287L16 3m-7 9h6m1-9a4 4 0 1 1-8 0");
}

.k_huxub2d {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M8 3a4 4 0 0 0 8 0l.865 4.327c.088.436.027.889-.172 1.287L15 12l3.057 5.503A2.354 2.354 0 0 1 16 21H8a2.354 2.354 0 0 1-2.057-3.497L9 12L7.307 8.614a2 2 0 0 1-.172-1.287Z");
}
</style><g class="ft5dv1b6b"><path class="k_huxub2d"/><path class="j3fkqqgjk"/></g>`,
		"fallback": "coolicons:dress-duotone-round",
	});
}

export default Component;
