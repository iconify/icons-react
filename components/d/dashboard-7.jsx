import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jr9okmbej.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jr9okmbej"/>`,
		"fallback": "qingicon:dashboard-7",
	});
}

export default Component;
