import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ohp7qnb_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ohp7qnb_n"/>`,
		"fallback": "nodo:bell-plus",
	});
}

export default Component;
