import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f2p_x3tze.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f2p_x3tze"/>`,
		"fallback": "pikaicons:at-mark",
	});
}

export default Component;
