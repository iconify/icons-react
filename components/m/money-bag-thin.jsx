import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/ssffvp7nm.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ssffvp7nm"/>`,
		"fallback": "pullo:money-bag-thin",
	});
}

export default Component;
