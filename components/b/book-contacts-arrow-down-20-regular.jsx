import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.xwgxl2bbe {
  fill: currentColor;
  d: path("M14.5 10a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9M14 2a2 2 0 0 1 2 2v5.208a5.5 5.5 0 0 0-1-.185V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v11h4.023q.047.517.185 1H5a1 1 0 0 0 1 1h3.602q.274.538.656 1H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm.5 10a.5.5 0 0 0-.5.5v2.793l-1.146-1.146a.5.5 0 1 0-.707.707l2.001 2.002a.5.5 0 0 0 .35.144h.005a.5.5 0 0 0 .35-.146l2-2a.5.5 0 1 0-.707-.707L15 15.293V12.5a.5.5 0 0 0-.5-.5m-3.16-2a5.5 5.5 0 0 0-2.118 2.952C7.647 12.752 7 11.94 7 11.125C7 10.504 7.576 10 8.286 10zM10 6a1.5 1.5 0 1 1 0 3a1.5 1.5 0 0 1 0-3");
}
</style><path class="xwgxl2bbe"/>`,
		"fallback": "fluent:book-contacts-arrow-down-20-regular",
	});
}

export default Component;
