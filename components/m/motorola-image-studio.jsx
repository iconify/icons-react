import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.rna7nyctm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.625 16.751c2.75-6 8.583-10 18-10l-11 24c-2.75 6-8.583 10-18 10zm18.875 10.5a1 1 0 0 0-.93.633l-1.539 3.898l-3.898 1.54a1 1 0 0 0 0 1.859l3.898 1.539l1.54 3.898a1 1 0 0 0 1.859 0l1.539-3.898l3.898-1.54a1 1 0 0 0 0-1.859l-3.898-1.539l-1.54-3.898a1 1 0 0 0-.929-.633");
}
</style><path class="rna7nyctm"/>`,
		"fallback": "arcticons:motorola-image-studio",
	});
}

export default Component;
