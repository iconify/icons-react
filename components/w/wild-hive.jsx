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
		"content": `<style>.db0jnobln {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.537 30.661V17.339L24 10.679l-11.537 6.66v13.322L24 37.321z");
}

.iuolb9j5d {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.62 34.75v-21.5L24 2.5L5.38 13.25v21.5L24 45.5z");
}
</style><path class="iuolb9j5d"/><path class="db0jnobln"/>`,
		"fallback": "arcticons:wild-hive",
	});
}

export default Component;
