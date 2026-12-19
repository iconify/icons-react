import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nysf66g_l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nysf66g_l"/>`,
		"fallback": "qingicon:calendar-2-days",
	});
}

export default Component;
