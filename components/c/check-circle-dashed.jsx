import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jpyc7-s4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jpyc7-s4b"/>`,
		"fallback": "nodo:check-circle-dashed",
	});
}

export default Component;
