import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pn1lklhyg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pn1lklhyg"/>`,
		"fallback": "nodo:cloud-x",
	});
}

export default Component;
