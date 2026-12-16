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
		"content": `<style>.j7fzyzbei {
  cx: 22px;
  cy: 25.68px;
  r: 0.75px;
  fill: currentColor;
}

.ke8wauv8u {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 21.18h4l-2-8c6.5.5 13.25 9.25 5 19l-1-3c-4-2.25-6-4.25-6-8m37 0h-4l2-8c-6.5.5-13.25 9.25-5 19l1-3c4-2.25 6-4.25 6-8M12.892 38.001a11.501 11.501 0 0 1 22.218 0M22.5 21.68v-7m3 7v-7m8.5-2c-2.5-4.5-8.5-3-8.5 2m-11.5-2c2.5-4.5 8.5-3 8.5 2m-9.608 23.262h22.217");
}

.r6t4kknzn {
  cx: 26px;
  cy: 25.68px;
  r: 0.75px;
  fill: currentColor;
}
</style><path class="ke8wauv8u"/><circle class="j7fzyzbei"/><circle class="r6t4kknzn"/>`,
		"fallback": "arcticons:homarr",
	});
}

export default Component;
