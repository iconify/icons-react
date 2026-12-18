import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e-ussx9em.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e-ussx9em"/>`,
		"fallback": "nodo:hearts",
	});
}

export default Component;
