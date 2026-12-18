import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kht1u6b6m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kht1u6b6m"/>`,
		"fallback": "nodo:physiotherapy",
	});
}

export default Component;
