import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h75-t0e-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h75-t0e-m"/>`,
		"fallback": "nodo:search-x",
	});
}

export default Component;
