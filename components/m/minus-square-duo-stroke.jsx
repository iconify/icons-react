import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lkfgyab7i.css';
import '../../css/y/yeynieo-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lkfgyab7i"/><path class="yeynieo-m"/>`,
		"fallback": "pikaicons:minus-square-duo-stroke",
	});
}

export default Component;
