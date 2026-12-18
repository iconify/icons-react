import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x0cmfcb0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x0cmfcb0b"/>`,
		"fallback": "nodo:t-shirt",
	});
}

export default Component;
