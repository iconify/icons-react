import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wo-z8e38y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wo-z8e38y"/>`,
		"fallback": "nodo:pointer-hand",
	});
}

export default Component;
