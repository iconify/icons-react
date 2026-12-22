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
		"content": `<style>.i1cp-ebcn {
  stroke-opacity: 0.4;
  d: path("M10 13h4v4h-4Zm-6 6h2v2H4Zm14 0h2v2h-2ZM4 15h6m4 0h6M5 20c0-3 2-5 5-5m9 5c0-3-2-5-5-5");
}

.mopz4wbzl {
  d: path("M5 10V3h8m6 6v1m-6-7l6 6m-6-6v6h6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="i1cp-ebcn"/><path class="mopz4wbzl"/></g>`,
		"fallback": "coolicons:file-vector-duocolor-sharp",
	});
}

export default Component;
