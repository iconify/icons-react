import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jzd6w9bws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jzd6w9bws"/>`,
		"fallback": "nodo:wallet-x",
	});
}

export default Component;
