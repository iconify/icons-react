import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lrzj1ug0f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lrzj1ug0f"/>`,
		"fallback": "nodo:cloud",
	});
}

export default Component;
