import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xc1ia1bjj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xc1ia1bjj"/>`,
		"fallback": "qingicon:calendar-simple-month",
	});
}

export default Component;
