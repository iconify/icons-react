import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e9yd1xw1g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e9yd1xw1g primary"/>`,
		"fallback": "iconaut:linux-duotone",
	});
}

export default Component;
