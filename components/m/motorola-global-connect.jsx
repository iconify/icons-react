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
		"content": `<style>.h7l63ibwg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.099 27.824a21.922 14.275 45 0 1-14.275 14.275A21.922 14.275 45 0 1 5.902 20.177A21.922 14.275 45 0 1 20.177 5.902m6.336-.402c8.837 0 16 7.163 16 16m-16-10c5.523 0 10 4.477 10 10");
}

.r_6wyjboo {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M26.513 17.5a4 4 0 0 1 4 4");
}
</style><path class="h7l63ibwg"/><path class="r_6wyjboo"/>`,
		"fallback": "arcticons:motorola-global-connect",
	});
}

export default Component;
