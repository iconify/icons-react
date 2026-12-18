import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gt0y9vynj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gt0y9vynj"/>`,
		"fallback": "nodo:spa",
	});
}

export default Component;
