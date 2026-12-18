import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a7yf30xdn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a7yf30xdn"/>`,
		"fallback": "nodo:coil-spring",
	});
}

export default Component;
