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
		"content": `<style>.tgq1edb5u {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h5m3-18l6 6m-6-6v6h6m-5 12v-3l4-4l3 3l-4 4Z");
}
</style><path class="tgq1edb5u"/>`,
		"fallback": "coolicons:file-edit-corner-sharp",
	});
}

export default Component;
