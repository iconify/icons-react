import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yrd3dd15l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yrd3dd15l"/>`,
		"fallback": "qingicon:corner-fat-right-up",
	});
}

export default Component;
