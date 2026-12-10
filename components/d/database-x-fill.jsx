import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f2d4fwn8q.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f2d4fwn8q"/>`,
		"fallback": "pullo:database-x-fill",
	});
}

export default Component;
