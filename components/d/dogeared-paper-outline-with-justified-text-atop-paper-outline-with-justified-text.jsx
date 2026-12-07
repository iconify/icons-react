import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d6useccrb.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d6useccrb"/>`,
		"fallback": "pinhead:dogeared-paper-outline-with-justified-text-atop-paper-outline-with-justified-text",
	});
}

export default Component;
