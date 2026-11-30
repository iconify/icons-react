import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/orpds5miz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="orpds5miz"/>`,
		"fallback": "esoteric:sign-aquarius",
	});
}

export default Component;
