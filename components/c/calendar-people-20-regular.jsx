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
		"content": `<style>.qml4b08om {
  fill: currentColor;
  d: path("M14.4 15a1.6 1.6 0 0 1 1.6 1.6c0 1.183-.8 2.4-3 2.4s-3-1.217-3-2.4a1.6 1.6 0 0 1 1.6-1.6zm3.4 0a1.2 1.2 0 0 1 1.2 1.2c0 .888-.6 1.8-2.25 1.8h-.046A3.4 3.4 0 0 0 17 16.6a2.6 2.6 0 0 0-.55-1.6zM14.5 3A2.5 2.5 0 0 1 17 5.5v5c-.36 0-.699.085-1 .234V7H4v7.5A1.5 1.5 0 0 0 5.5 16h3.571a2.6 2.6 0 0 0-.071.6q.001.199.025.4H5.5A2.5 2.5 0 0 1 3 14.5v-9A2.5 2.5 0 0 1 5.5 3zM13 10.5a1.75 1.75 0 1 1 0 3.5a1.75 1.75 0 0 1 0-3.5m4 1a1.25 1.25 0 1 1 0 2.5a1.25 1.25 0 0 1 0-2.5M5.5 4A1.5 1.5 0 0 0 4 5.5V6h12v-.5A1.5 1.5 0 0 0 14.5 4z");
}
</style><path class="qml4b08om"/>`,
		"fallback": "fluent:calendar-people-20-regular",
	});
}

export default Component;
