import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jc1kjybto.css';
import '../../css/v/vqu0-9v9s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jc1kjybto"/><path class="vqu0-9v9s"/>`,
		"fallback": "pikaicons:award-medal-duo-stroke",
	});
}

export default Component;
