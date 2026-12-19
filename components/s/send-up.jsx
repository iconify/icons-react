import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hr1adwb8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hr1adwb8x"/>`,
		"fallback": "qingicon:send-up",
	});
}

export default Component;
