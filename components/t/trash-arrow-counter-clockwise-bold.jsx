import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fcjpq8bnp.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fcjpq8bnp"/>`,
		"fallback": "pullo:trash-arrow-counter-clockwise-bold",
	});
}

export default Component;
