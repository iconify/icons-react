import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mtwh9t4ll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mtwh9t4ll"/>`,
		"fallback": "nodo:infinity",
	});
}

export default Component;
