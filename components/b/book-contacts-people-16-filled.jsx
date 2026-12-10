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
		"content": `<style>.wva3owf2q {
  fill: currentColor;
  d: path("M11.4 12a1.6 1.6 0 0 1 1.6 1.6c0 1.183-.8 2.4-3 2.4s-3-1.217-3-2.4A1.6 1.6 0 0 1 8.6 12zM11 1a2 2 0 0 1 2 2v4.734q-.28.14-.51.348A2.75 2.75 0 0 0 8.422 7H6.7a1.2 1.2 0 0 0-1.2 1.2c0 .714.58 1.532 1.84 1.745c.113.429.323.817.61 1.137c-.93.24-1.655.98-1.878 1.915H4V13a1 1 0 0 0 1 1h1.025c.039.336.123.675.27 1H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zm3.8 11a1.2 1.2 0 0 1 1.2 1.2c0 .888-.6 1.8-2.25 1.8h-.046A3.4 3.4 0 0 0 14 13.6a2.6 2.6 0 0 0-.55-1.6zM10 7.5a1.75 1.75 0 1 1 0 3.5a1.75 1.75 0 0 1 0-3.5m4 1a1.25 1.25 0 1 1 0 2.5a1.25 1.25 0 0 1 0-2.5m-6-5A1.25 1.25 0 1 0 8 6a1.25 1.25 0 0 0 0-2.5");
}
</style><path class="wva3owf2q"/>`,
		"fallback": "fluent:book-contacts-people-16-filled",
	});
}

export default Component;
