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
		"content": `<style>.abbw57bvi {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m24.17 30.01l-5.64-3.256v-6.512l5.64-3.256l5.64 3.256v6.512zm-11.5-14.96l-2.639-1.524V10.48l2.639-1.524l2.639 1.524v3.046zm23 0l-2.639-1.524V10.48l2.639-1.524l2.639 1.524v3.046zM14.49 9.91a17 17 0 0 1 19.01 0m.18 27.68a17 17 0 0 1-19.01 0M38.1 13.75a17 17 0 0 1 0 19.5m-27.86-19.5a17 17 0 0 0 0 19.5m3.75-18.97l5.44 5.445m14.92-5.435l-5.439 5.439M34.35 32.71l-5.439-5.439M13.99 32.71l5.44-5.443");
}

.rbh9o3b3p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m12.67 38.05l-2.639-1.524V33.48l2.639-1.524l2.639 1.524v3.046zm23 0l-2.639-1.524V33.48l2.639-1.524l2.639 1.524v3.046z");
}

.xm9uzjeuh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M45.5 24c0 11.874-9.626 21.5-21.5 21.5S2.5 35.874 2.5 24S12.126 2.5 24 2.5S45.5 12.126 45.5 24");
}
</style><path class="rbh9o3b3p"/><path class="xm9uzjeuh"/><path class="abbw57bvi"/>`,
		"fallback": "arcticons:servarr",
	});
}

export default Component;
