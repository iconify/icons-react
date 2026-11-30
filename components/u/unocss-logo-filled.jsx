import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yu8janzcy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yu8janzcy"/>`,
		"fallback": "kineticons:unocss-logo-filled",
	});
}

export default Component;
