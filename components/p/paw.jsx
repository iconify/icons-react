import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/etfi8kb-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="etfi8kb-c"/>`,
		"fallback": "nodo:paw",
	});
}

export default Component;
