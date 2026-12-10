import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u-p-2isxi.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u-p-2isxi"/>`,
		"fallback": "pullo:map-pin-x-bold",
	});
}

export default Component;
