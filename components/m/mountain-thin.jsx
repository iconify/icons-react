import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e38_8acvb.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e38_8acvb"/>`,
		"fallback": "pullo:mountain-thin",
	});
}

export default Component;
