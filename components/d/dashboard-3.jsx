import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/di62xn8mh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="di62xn8mh"/>`,
		"fallback": "qingicon:dashboard-3",
	});
}

export default Component;
