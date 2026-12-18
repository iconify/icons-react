import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lwf3jjbap.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lwf3jjbap"/>`,
		"fallback": "nodo:phone-lock",
	});
}

export default Component;
