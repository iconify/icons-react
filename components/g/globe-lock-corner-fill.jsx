import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.q82o1xbfk {
  fill: currentColor;
  d: path("M11.994 9H8.017q.035-1.097.164-2.187c.137-1.163.498-3.378 1.302-4.434C9.599 2.228 9.789 2 10 2c.158 0 .318.027.461.096c1.499.723 1.518 5.769 1.533 6.904M7.142 2.522c-.351.855-.577 1.767-.742 2.675A26 26 0 0 0 6.016 9H2.055a8.04 8.04 0 0 1 5.087-6.478M17.928 9h-3.934c-.016-1.218-.058-2.438-.2-3.648c-.106-.906-.264-1.818-.573-2.679a8.01 8.01 0 0 1 4.697 6.184q.01.07.01.143M2.055 11h3.961c.034 1.275.162 2.545.383 3.801c.165.907.391 1.818.742 2.672A8.03 8.03 0 0 1 2.055 11m5.962 0H12v2.528l-.035.021A3.99 3.99 0 0 0 10 16.939a1 1 0 0 1-.418.802c-.255-.286-.431-.639-.577-.99c-.265-.636-.441-1.319-.578-1.993c-.249-1.236-.368-2.499-.41-3.758M20 15a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2a3 3 0 1 1 6 0m-4 0h2a1 1 0 0 0-2 0m4 2h-6v3h6Z");
}
</style><path class="q82o1xbfk"/>`,
		"fallback": "coolicons:globe-lock-corner-fill",
	});
}

export default Component;
