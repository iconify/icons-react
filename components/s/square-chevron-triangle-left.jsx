import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fciecmb0h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fciecmb0h"/>`,
		"fallback": "qingicon:square-chevron-triangle-left",
	});
}

export default Component;
