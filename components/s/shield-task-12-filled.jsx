import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":12,"height":12};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.sq-xgubsq {
  fill: currentColor;
  d: path("M5.734 1.075c.16-.1.371-.1.532 0c2.094 1.306 3.74 1.41 3.763 1.41c.26.02.47.23.471.5v3.012c0 3.519-4.168 4.92-4.354 4.983c-.05.02-.1.02-.15.02s-.101 0-.151-.02C5.662 10.918 1.5 9.527 1.5 5.997V2.985c0-.27.21-.48.47-.5c.029 0 1.668-.113 3.764-1.41m2.62 3.321a.5.5 0 0 0-.708 0L5.5 6.543L4.354 5.396a.5.5 0 1 0-.708.708l1.5 1.5a.5.5 0 0 0 .708 0l2.5-2.5a.5.5 0 0 0 0-.708");
}
</style><path class="sq-xgubsq"/>`,
		"fallback": "fluent:shield-task-12-filled",
	});
}

export default Component;
