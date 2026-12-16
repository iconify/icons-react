import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wewe2t77p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wewe2t77p"/>`,
		"fallback": "withicons:map-pin-house-gloss",
	});
}

export default Component;
