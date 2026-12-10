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
		"content": `<style>.d32m6-cvp {
  fill: currentColor;
  d: path("M5.734 1.075c.16-.1.371-.1.532 0c2.094 1.306 3.74 1.41 3.763 1.41c.26.02.47.23.471.5v3.012c0 3.52-4.168 4.92-4.354 4.983c-.05.02-.1.02-.15.02s-.101 0-.151-.02C5.662 10.918 1.5 9.528 1.5 5.997V2.985c0-.27.21-.48.47-.5c.029 0 1.668-.113 3.764-1.41m.261 1.01c-1.541.91-2.843 1.23-3.504 1.34v2.572c0 2.461 2.803 3.703 3.504 3.973c.7-.27 3.504-1.512 3.504-3.973V3.426c-.66-.11-1.962-.43-3.504-1.341m1.651 2.311a.5.5 0 1 1 .708.708l-2.5 2.5a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 0 1 .708-.708L5.5 6.543z");
}
</style><path class="d32m6-cvp"/>`,
		"fallback": "fluent:shield-task-12-regular",
	});
}

export default Component;
