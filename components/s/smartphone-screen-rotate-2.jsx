import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gt7putnge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gt7putnge"/>`,
		"fallback": "qingicon:smartphone-screen-rotate-2",
	});
}

export default Component;
