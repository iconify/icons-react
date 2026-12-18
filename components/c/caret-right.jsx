import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kaoki989j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kaoki989j"/>`,
		"fallback": "nodo:caret-right",
	});
}

export default Component;
