import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j6rb9nb2r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j6rb9nb2r"/>`,
		"fallback": "kineticons:xda-developers-logo",
	});
}

export default Component;
