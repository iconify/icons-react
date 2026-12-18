import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yagu33wzs.css';
import '../../css/y/yux0lrhmy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yagu33wzs"/><path class="yux0lrhmy"/>`,
		"fallback": "pikaicons:bookmark-duo-solid",
	});
}

export default Component;
