import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mf7txso7q.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mf7txso7q"/>`,
		"fallback": "pinhead:dogeared-paper-with-justified-text-atop-paper-with-justified-text",
	});
}

export default Component;
