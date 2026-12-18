import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t12tw_n4o.css';
import '../../css/d/dvgga9l2z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t12tw_n4o"/><path class="dvgga9l2z"/>`,
		"fallback": "pikaicons:alert-triangle-duo-stroke",
	});
}

export default Component;
