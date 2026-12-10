import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/ho6pxhior.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ho6pxhior"/>`,
		"fallback": "pullo:trash-arrow-counter-clockwise-thin",
	});
}

export default Component;
