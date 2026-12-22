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
		"content": `<style>.ur5iabxmo {
  fill: currentColor;
  d: path("M18 12h-.018c-.79 0-1.548.314-2.106.874l-3.001 3.001a3.01 3.01 0 0 0-.479 3.626A1 1 0 0 1 11.529 21H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v3.529a1 1 0 0 1-1.499.867A3 3 0 0 0 18 12m-.707 9.707l-3-3a1 1 0 0 1 1.414-1.414L17 18.586V15a1 1 0 0 1 2 0v3.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0");
}
</style><path class="ur5iabxmo"/>`,
		"fallback": "coolicons:note-download-corner-fill-round",
	});
}

export default Component;
