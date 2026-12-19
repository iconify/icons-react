import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dmzovi4qz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dmzovi4qz"/>`,
		"fallback": "qingicon:calendar-today",
	});
}

export default Component;
