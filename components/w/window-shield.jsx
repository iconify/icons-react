import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m6hc6xmyf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m6hc6xmyf"/>`,
		"fallback": "qingicon:window-shield",
	});
}

export default Component;
