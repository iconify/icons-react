import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mg6c3qb5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mg6c3qb5o"/>`,
		"fallback": "kineticons:postman-logo-filled",
	});
}

export default Component;
