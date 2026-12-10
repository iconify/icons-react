import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yx8dw4-lz.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yx8dw4-lz"/>`,
		"fallback": "pullo:map-pin-star-light",
	});
}

export default Component;
