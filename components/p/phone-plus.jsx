import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f99ieob2c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f99ieob2c"/>`,
		"fallback": "nodo:phone-plus",
	});
}

export default Component;
