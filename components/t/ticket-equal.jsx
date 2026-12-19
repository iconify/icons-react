import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zq5y3kblf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zq5y3kblf"/>`,
		"fallback": "qingicon:ticket-equal",
	});
}

export default Component;
