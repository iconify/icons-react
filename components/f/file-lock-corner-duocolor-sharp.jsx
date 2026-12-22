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

.palwwpbqi {
  stroke-opacity: 0.4;
  d: path("M15 17h6v4h-6Zm1 0v-1a2 2 0 1 1 4 0v1");
}

.u_nv12bdv {
  d: path("M13 3H5v18h6m2-18l6 6m-6-6v6h6");
}
</style><g class="nrj6p8qat"><path class="palwwpbqi"/><path class="u_nv12bdv"/></g>`,
		"fallback": "coolicons:file-lock-corner-duocolor-sharp",
	});
}

export default Component;
