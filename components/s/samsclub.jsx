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
		"content": `<style>.eg5-7acss {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M2.5 24L20.045 6.455L37.589 24L20.045 41.545Z");
}

.n-4of3b8y {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.41 24L27.956 6.455L45.5 24L27.955 41.545Z");
}
</style><path class="eg5-7acss"/><path class="n-4of3b8y"/>`,
		"fallback": "arcticons:samsclub",
	});
}

export default Component;
