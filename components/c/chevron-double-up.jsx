import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d-abol6jc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d-abol6jc"/>`,
		"fallback": "nodo:chevron-double-up",
	});
}

export default Component;
