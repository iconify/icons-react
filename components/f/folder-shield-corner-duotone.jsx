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
		"content": `<style>.bpp76j61u {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.242 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v3.515M18 15q1 1 2 1a1 1 0 0 1 1 1c0 2-1.25 3.25-3 4c-1.75-.75-3-2-3-4a1 1 0 0 1 1-1q1 0 2-1");
}

.ft5dv1b6b {
  fill: none;
}

.nyrojmbre {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6h7a2 2 0 0 1 2 2v3.515h-.986l-.325-.147l-.009-.003a4 4 0 0 0-4.194.516a1 1 0 0 1-.438.204A4.99 4.99 0 0 0 11 16.986a7.6 7.6 0 0 0 .242 2.048V20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5Zm6 9c.533.533 1.218 1 2 1a1 1 0 0 1 1 1c-.002 1.994-1.259 3.253-3 4c-1.741-.747-2.998-2.006-3-4a1 1 0 0 1 1-1c.782 0 1.467-.467 2-1");
}
</style><g class="ft5dv1b6b"><path class="nyrojmbre"/><path class="bpp76j61u"/></g>`,
		"fallback": "coolicons:folder-shield-corner-duotone",
	});
}

export default Component;
