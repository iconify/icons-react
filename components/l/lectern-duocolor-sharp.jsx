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

.u_uxhwb4p {
  d: path("M3 11h18l-2 4H5zm6 4v6m6-6v6m-9 0h12");
}

.vphljsblp {
  stroke-opacity: 0.4;
  d: path("M16 11V8l-3-3m-2-1a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}
</style><g class="nrj6p8qat"><path class="vphljsblp"/><path class="u_uxhwb4p"/></g>`,
		"fallback": "coolicons:lectern-duocolor-sharp",
	});
}

export default Component;
