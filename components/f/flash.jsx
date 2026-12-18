import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/frqc3xudu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="frqc3xudu"/>`,
		"fallback": "nodo:flash",
	});
}

export default Component;
