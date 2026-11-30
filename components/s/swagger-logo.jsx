import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w51r39x6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w51r39x6j"/>`,
		"fallback": "kineticons:swagger-logo",
	});
}

export default Component;
