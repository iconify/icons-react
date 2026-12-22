import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/i4rk9abji.css';
import '../../css/t/tty4wkbtp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="i4rk9abji"/><path class="tty4wkbtp"/></g>`,
		"fallback": "matita:tablet",
	});
}

export default Component;
