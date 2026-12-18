import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cip2r87bd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cip2r87bd"/>`,
		"fallback": "nodo:badge-x",
	});
}

export default Component;
