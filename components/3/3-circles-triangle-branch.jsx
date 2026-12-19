import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xxdjqfbaf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xxdjqfbaf"/>`,
		"fallback": "qingicon:3-circles-triangle-branch",
	});
}

export default Component;
