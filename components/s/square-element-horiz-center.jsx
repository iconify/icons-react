import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k5n1hd56e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k5n1hd56e"/>`,
		"fallback": "qingicon:square-element-horiz-center",
	});
}

export default Component;
