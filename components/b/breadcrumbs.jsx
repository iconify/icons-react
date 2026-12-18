import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hsi8j4dhg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hsi8j4dhg"/>`,
		"fallback": "nodo:breadcrumbs",
	});
}

export default Component;
