import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/waek4bbtw.css';
import '../../css/x/xby5hj1lu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="waek4bbtw"/><path class="xby5hj1lu"/>`,
		"fallback": "pikaicons:truck-duo-solid",
	});
}

export default Component;
