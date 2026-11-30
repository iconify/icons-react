import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qbbn47boe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qbbn47boe"/>`,
		"fallback": "esoteric:planet-uranus",
	});
}

export default Component;
