import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nlw6lrh6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nlw6lrh6u"/>`,
		"fallback": "pikaicons:notification-bell-on-solid",
	});
}

export default Component;
