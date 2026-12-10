import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pr8eeeght.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pr8eeeght"/>`,
		"fallback": "pullo:globe-pin-fill",
	});
}

export default Component;
