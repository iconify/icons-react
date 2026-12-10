import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v65w5yvjv.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v65w5yvjv"/>`,
		"fallback": "pullo:map-pin-heart-bold",
	});
}

export default Component;
