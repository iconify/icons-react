import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qu9oy5blr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qu9oy5blr"/>`,
		"fallback": "qingicon:translate-4",
	});
}

export default Component;
