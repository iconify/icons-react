import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/ww9j_up2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ww9j_up2d"/>`,
		"fallback": "qingicon:calendar-time-corner",
	});
}

export default Component;
