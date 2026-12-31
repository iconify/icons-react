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
		"content": `<style>.xbnzcjo0j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 5h18v14H3Zm3 4v3h4m0-3v6m4-6v6m4-6l-3 3l3 3m-4-3h1");
}
</style><path class="xbnzcjo0j"/>`,
		"fallback": "coolicons:badge-4k-sharp",
	});
}

export default Component;
