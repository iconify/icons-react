import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tquy9l3he.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tquy9l3he"/>`,
		"fallback": "pullo:file-warning-bold",
	});
}

export default Component;
