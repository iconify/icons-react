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
		"content": `<style>.pihxchblr {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M44.44 29.554L29.6 44.284c-.059.06-.148.088-.207.06L9.123 38.94c-.09-.03-.15-.09-.15-.148l-5.461-20.14c-.03-.089 0-.148.06-.207l14.84-14.73c.058-.06.148-.088.207-.06l20.27 5.403c.09.03.148.09.148.148l5.432 20.14c.06.088.03.148-.03.207zm-19.89-16.03L3.54 18.572c-.03 0-.058.06-.03.09l15.67 14.7c.03.03.09.03.09-.03l5.342-19.78c.03 0-.029-.059-.06-.03z");
}
</style><path class="pihxchblr"/>`,
		"fallback": "arcticons:crystal-lang",
	});
}

export default Component;
