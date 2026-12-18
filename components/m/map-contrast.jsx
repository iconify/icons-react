import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i9592jbbr.css';
import '../../css/g/ghks1plth.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i9592jbbr"/><path class="ghks1plth"/>`,
		"fallback": "pikaicons:map-contrast",
	});
}

export default Component;
