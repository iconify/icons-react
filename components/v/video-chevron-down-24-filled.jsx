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
		"content": `<style>.lo46tfb5r {
  fill: currentColor;
  d: path("M5.5 13a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m3.354 4.147a.5.5 0 0 0-.708 0L5.5 19.793l-2.646-2.646a.5.5 0 1 0-.708.707l3 3a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0 0-.707M11.75 5A3.25 3.25 0 0 1 15 8.25v7.5a3.25 3.25 0 0 1-3.02 3.241q.019-.243.02-.491a6.5 6.5 0 0 0-10-5.476V8.25A3.25 3.25 0 0 1 5.25 5zm7.508 1.313c1.16-.801 2.744.03 2.744 1.44v8.495c0 1.41-1.583 2.241-2.744 1.44L16 15.44V8.563z");
}
</style><path class="lo46tfb5r"/>`,
		"fallback": "fluent:video-chevron-down-24-filled",
	});
}

export default Component;
