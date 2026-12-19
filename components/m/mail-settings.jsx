import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/feghn89_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="feghn89_q"/>`,
		"fallback": "qingicon:mail-settings",
	});
}

export default Component;
