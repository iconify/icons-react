import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/usf8rvbcr.css';
import '../../css/t/tmgntrbby.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="usf8rvbcr"/><path class="tmgntrbby"/>`,
		"fallback": "pikaicons:tv-contrast",
	});
}

export default Component;
