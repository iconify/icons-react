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
		"content": `<style>.bal5jidkz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.005 31.83v-3.47l4.78 4.78l-4.78 4.78z");
}

.ewvqz0bas {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m24.005 3.51l-6 6h-8.49v8.5l-6 6l6 6v8.48h8.49l6 6l6-6h8.48v-8.48l6-6l-6-6V9.52h-8.48z");
}

.pnkljdbho {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31.675 29.19a9.26 9.26 0 0 0-7.67-14.43m-7.67 4.08a9.16 9.16 0 0 0-1.58 5.17a9.25 9.25 0 0 0 9.25 9.25m0-17.07v3.48l-4.78-4.79l4.78-4.78z");
}
</style><path class="ewvqz0bas"/><path class="pnkljdbho"/><path class="bal5jidkz"/>`,
		"fallback": "arcticons:etebase",
	});
}

export default Component;
