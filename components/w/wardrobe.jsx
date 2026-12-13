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
		"content": `<style>.f9v-l-psq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 2L22 2M4 2L4 18C4 19.1046 4.8954 20 6 20L18 20C19.1046 20 20 19.1046 20 18L20 2M12 2L12 15M4 15L20 15M8 8L8 10M16 8L16 10M7 20L7 22M17 20L17 22");
}
</style><path class="f9v-l-psq"/>`,
		"fallback": "keyline-icons:wardrobe",
	});
}

export default Component;
