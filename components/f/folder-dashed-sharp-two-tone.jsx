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
		"content": `<style>.w0_ru_bvk {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 10.5L3 4L9.5 4L12 6.5L14.5 6.5M17 6.5L21 6.5L21 10.5M21 13L21 20L17 20M14.5 20L9.5 20M7 20L3 20L3 13");
}
</style><path class="w0_ru_bvk"/>`,
		"fallback": "keyline-icons:folder-dashed-sharp-two-tone",
	});
}

export default Component;
