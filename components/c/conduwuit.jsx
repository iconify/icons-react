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
		"content": `<style>.su538kb7r {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M33.028 28.514c2.806 10.473 14.258-.452 7.222-4.514m-7.222-4.514c2.806-10.473 14.258.452 7.222 4.514m-25.278 4.514C12.166 38.987.714 28.062 7.75 24m7.222-4.514C12.166 9.013.714 19.938 7.75 24m7.222-4.514h18.056m-.066 9.028h-17.99m2.806 0l12.444-9.028");
}
</style><path class="su538kb7r"/>`,
		"fallback": "arcticons:conduwuit",
	});
}

export default Component;
