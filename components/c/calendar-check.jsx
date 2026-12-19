import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/drag2sbbs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="drag2sbbs"/>`,
		"fallback": "qingicon:calendar-check",
	});
}

export default Component;
