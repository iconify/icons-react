import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fo66atvvz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fo66atvvz"/>`,
		"fallback": "nodo:audio-description",
	});
}

export default Component;
