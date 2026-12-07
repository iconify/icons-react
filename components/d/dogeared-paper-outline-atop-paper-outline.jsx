import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yk396wbsy.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yk396wbsy"/>`,
		"fallback": "pinhead:dogeared-paper-outline-atop-paper-outline",
	});
}

export default Component;
