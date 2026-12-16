import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vpjbdsbmo.css';
import '../../css/p/pfyzebb1q.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="vpjbdsbmo"/><path class="pfyzebb1q"/>`,
		"fallback": "selfhst:sanctuarycue",
	});
}

export default Component;
