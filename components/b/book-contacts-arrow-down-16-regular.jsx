import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.duk-8pb7t {
  fill: currentColor;
  d: path("M11.5 7a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9M11 1a2 2 0 0 1 2 2v3.208a5.5 5.5 0 0 0-1-.185V3a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v8.997h2.023q.047.517.185 1H4V13a1 1 0 0 0 1 1h1.602q.274.538.656 1H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zm.5 8a.5.5 0 0 0-.5.5v2.793l-1.146-1.146a.5.5 0 1 0-.708.707l2.002 2.002a.5.5 0 0 0 .35.144h.005a.5.5 0 0 0 .35-.146l2-2a.5.5 0 1 0-.707-.707L12 12.293V9.5a.5.5 0 0 0-.5-.5M8.34 7a5.5 5.5 0 0 0-1.995 2.581c-.573-.36-.845-.893-.845-1.38A1.2 1.2 0 0 1 6.7 7zM8 3.5A1.25 1.25 0 1 1 8 6a1.25 1.25 0 0 1 0-2.5");
}
</style><path class="duk-8pb7t"/>`,
		"fallback": "fluent:book-contacts-arrow-down-16-regular",
	});
}

export default Component;
