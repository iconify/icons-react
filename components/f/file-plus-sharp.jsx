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
		"content": `<style>.fjfallb7k {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 22L4 22L4 2L14 2L20 8L20 13M14 2L14 8L20 8M17 15L17 23M13 19L21 19");
}
</style><path class="fjfallb7k"/>`,
		"fallback": "keyline-icons:file-plus-sharp",
	});
}

export default Component;
