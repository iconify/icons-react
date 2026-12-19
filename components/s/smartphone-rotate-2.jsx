import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o8b8nd3ej.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o8b8nd3ej"/>`,
		"fallback": "qingicon:smartphone-rotate-2",
	});
}

export default Component;
