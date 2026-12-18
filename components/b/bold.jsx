import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nnqu9lbeq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nnqu9lbeq"/>`,
		"fallback": "nodo:bold",
	});
}

export default Component;
