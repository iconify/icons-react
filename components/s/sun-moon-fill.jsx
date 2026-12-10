import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ybp422bhj.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ybp422bhj"/>`,
		"fallback": "pullo:sun-moon-fill",
	});
}

export default Component;
