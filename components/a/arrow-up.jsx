import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hj_9hwbwm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hj_9hwbwm"/>`,
		"fallback": "qingicon:arrow-up",
	});
}

export default Component;
