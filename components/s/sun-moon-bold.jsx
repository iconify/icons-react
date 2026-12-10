import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pmh7xdwgj.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pmh7xdwgj"/>`,
		"fallback": "pullo:sun-moon-bold",
	});
}

export default Component;
