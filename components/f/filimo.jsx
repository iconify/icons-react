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
		"content": `<style>.awkzkabrt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M41.98 36.696L6.02 42.5v-37l35.96 5.804z");
}

.zx40-bqle {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m11.519 11.957l27.57 4.029v16.027l-27.57 4.03z");
}
</style><path class="awkzkabrt"/><path class="zx40-bqle"/>`,
		"fallback": "arcticons:filimo",
	});
}

export default Component;
