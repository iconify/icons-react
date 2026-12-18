import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xk7xr2b1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xk7xr2b1e"/>`,
		"fallback": "nodo:stairs",
	});
}

export default Component;
