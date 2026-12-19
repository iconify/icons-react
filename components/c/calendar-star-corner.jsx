import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e7_xk1b5k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e7_xk1b5k"/>`,
		"fallback": "qingicon:calendar-star-corner",
	});
}

export default Component;
