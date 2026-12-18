import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv9qq8njc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sv9qq8njc"/>`,
		"fallback": "nodo:plane",
	});
}

export default Component;
