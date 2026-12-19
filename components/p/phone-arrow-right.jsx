import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jdrqjeo3a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jdrqjeo3a"/>`,
		"fallback": "qingicon:phone-arrow-right",
	});
}

export default Component;
