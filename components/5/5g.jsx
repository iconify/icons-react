import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y_csnk1uo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y_csnk1uo"/>`,
		"fallback": "nodo:5g",
	});
}

export default Component;
