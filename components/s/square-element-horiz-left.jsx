import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kfcj0oatt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kfcj0oatt"/>`,
		"fallback": "qingicon:square-element-horiz-left",
	});
}

export default Component;
