import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vz0c2bbwe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vz0c2bbwe"/>`,
		"fallback": "nodo:sign-language",
	});
}

export default Component;
