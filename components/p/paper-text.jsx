import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/frxeb_b7q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="frxeb_b7q"/>`,
		"fallback": "qingicon:paper-text",
	});
}

export default Component;
