import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e6b0ll64b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e6b0ll64b"/>`,
		"fallback": "nodo:lock-x",
	});
}

export default Component;
