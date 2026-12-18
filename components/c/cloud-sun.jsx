import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ezohm7lrf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ezohm7lrf"/>`,
		"fallback": "pikaicons:cloud-sun",
	});
}

export default Component;
