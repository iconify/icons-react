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
		"content": `<style>.n5d30tbqr {
  d: path("M12 6h7a2 2 0 0 1 2 2v8m-2 4H5a2 2 0 0 1-2-2V6c0-.552.224-1.052.586-1.414M9 4h1l2 2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.p52u7fomt {
  stroke-opacity: 0.4;
  d: path("m2 3l19 19");
}
</style><g class="nrj6p8qat"><path class="p52u7fomt"/><path class="n5d30tbqr"/></g>`,
		"fallback": "coolicons:folder-off-duocolor",
	});
}

export default Component;
