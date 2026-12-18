import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k79h7hbqa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k79h7hbqa"/>`,
		"fallback": "nodo:filter-x",
	});
}

export default Component;
