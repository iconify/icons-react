import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f3uwrz6uf.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f3uwrz6uf"/>`,
		"fallback": "pullo:waterfall-fill",
	});
}

export default Component;
