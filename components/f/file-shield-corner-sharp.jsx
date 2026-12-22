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
		"content": `<style>.r6tsoab0n {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h6.567M19 11V9m-6-6l6 6m-6-6v6h6m-1 6h3v2c0 2-1.25 3.25-3 4c-1.75-.75-3-2-3-4v-2z");
}
</style><path class="r6tsoab0n"/>`,
		"fallback": "coolicons:file-shield-corner-sharp",
	});
}

export default Component;
