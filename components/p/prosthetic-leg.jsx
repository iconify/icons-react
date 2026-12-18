import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bmxn5cc6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bmxn5cc6u"/>`,
		"fallback": "nodo:prosthetic-leg",
	});
}

export default Component;
