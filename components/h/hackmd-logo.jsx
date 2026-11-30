import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g8f2334kz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g8f2334kz"/>`,
		"fallback": "kineticons:hackmd-logo",
	});
}

export default Component;
