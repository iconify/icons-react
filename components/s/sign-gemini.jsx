import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kfw_do0dh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kfw_do0dh"/>`,
		"fallback": "esoteric:sign-gemini",
	});
}

export default Component;
