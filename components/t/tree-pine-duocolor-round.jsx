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
		"content": `<style>.hinep5g3c {
  d: path("m14 7l3.586 3.586A.828.828 0 0 1 17 12h-2l4.586 4.586A.828.828 0 0 1 19 18H5a.828.828 0 0 1-.586-1.414L9 12H7a.828.828 0 0 1-.586-1.414L10 7H9c-.663 0-.956-.835-.438-1.25L10.75 4a2 2 0 0 1 2.498 0l2.19 1.75C15.955 6.166 15.662 7 15 7z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oe7_vcbri {
  stroke-opacity: 0.4;
  d: path("M12 18v3");
}
</style><g class="nrj6p8qat"><path class="oe7_vcbri"/><path class="hinep5g3c"/></g>`,
		"fallback": "coolicons:tree-pine-duocolor-round",
	});
}

export default Component;
