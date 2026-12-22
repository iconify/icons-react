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
		"content": `<style>.v7ovdfykn {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h6.535M19 11V9m-6-6l6 6m-6-6v6h6m-4 9h6m-3-3v6");
}
</style><path class="v7ovdfykn"/>`,
		"fallback": "coolicons:file-plus-corner-sharp",
	});
}

export default Component;
