import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f6_7g4rdz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f6_7g4rdz"/>`,
		"fallback": "kineticons:umbraco-logo-filled",
	});
}

export default Component;
