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
		"content": `<style>.l8095wxlf {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M12 1C18.0751 1 23 5.92487 23 12C23 18.0751 18.0751 23 12 23C5.92487 23 1 18.0751 1 12C1 5.92487 5.92487 1 12 1ZM12 15C11.1716 15 10.5 15.6716 10.5 16.5C10.5 17.3284 11.1716 18 12 18C12.8284 18 13.5 17.3284 13.5 16.5C13.5 15.6716 12.8284 15 12 15ZM8 11C7.44772 11 7 11.4477 7 12C7 12.5523 7.44772 13 8 13L16 13C16.5523 13 17 12.5523 17 12C17 11.4477 16.5523 11 16 11L8 11ZM12 6C11.1716 6 10.5 6.6716 10.5 7.5C10.5 8.3284 11.1716 9 12 9C12.8284 9 13.5 8.3284 13.5 7.5C13.5 6.6716 12.8284 6 12 6Z");
}
</style><path clip-rule="evenodd" class="l8095wxlf"/>`,
		"fallback": "keyline-icons:circle-divide-fill",
	});
}

export default Component;
