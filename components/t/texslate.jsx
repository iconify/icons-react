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
		"content": `<style>.cxrlakbmm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.29 25.206C16.507 18.594 11.104 12.629 6.485 6.35c10.613-.053 21.225-.762 31.838 0c.573 2.2 1.773 4.492 2.953 6.876c0 0-.474 2.016-.79 1.985c-.315-.032-.721-.516-.721-.516c-3.675-9.662-18.39-4.8-27.613-6.079q6.805 7.11 12.507 15.598c-3.979 6.022-8.609 10.089-12.92 15.106c9.816-1.13 23.251 4.17 28.437-6.285c0 0 .432-.575.825-.412s.515 1.545.515 1.545Q39.61 37.26 38.528 42c-10.455-.072-21.11-1.146-31.323 0c3.543-6.145 8.52-11.332 13.086-16.794");
}
</style><path class="cxrlakbmm"/>`,
		"fallback": "arcticons:texslate",
	});
}

export default Component;
