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
		"content": `<style>.qygxveblt {
  fill: currentColor;
  d: path("M15.4 15a1.6 1.6 0 0 1 1.6 1.6c0 1.183-.8 2.4-3 2.4s-3-1.217-3-2.4a1.6 1.6 0 0 1 1.6-1.6zM14 2a2 2 0 0 1 2 2v6.365a2.75 2.75 0 0 0-1-.677V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v11h5.55c-.226.29-.391.63-.479 1H5a1 1 0 0 0 1 1h4.025c.039.336.123.675.27 1H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm4.8 13a1.2 1.2 0 0 1 1.2 1.2c0 .888-.6 1.8-2.25 1.8h-.046A3.4 3.4 0 0 0 18 16.6a2.6 2.6 0 0 0-.55-1.6zM14 10.5a1.75 1.75 0 1 1 0 3.5a1.75 1.75 0 0 1 0-3.5m4 1a1.25 1.25 0 1 1 0 2.5a1.25 1.25 0 0 1 0-2.5M11.714 10c.2 0 .389.041.557.112a2.74 2.74 0 0 0-.954 2.738c-.37.094-.807.15-1.317.15c-2.143 0-3-.938-3-1.875C7 10.504 7.576 10 8.286 10zM10 6a1.5 1.5 0 1 1 0 3a1.5 1.5 0 0 1 0-3");
}
</style><path class="qygxveblt"/>`,
		"fallback": "fluent:book-contacts-people-20-regular",
	});
}

export default Component;
