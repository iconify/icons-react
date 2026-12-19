import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oyp7-ackv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oyp7-ackv"/>`,
		"fallback": "qingicon:stacked-horiz",
	});
}

export default Component;
