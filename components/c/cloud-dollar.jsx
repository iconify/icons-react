import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/ba57e9bwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ba57e9bwk"/>`,
		"fallback": "nodo:cloud-dollar",
	});
}

export default Component;
