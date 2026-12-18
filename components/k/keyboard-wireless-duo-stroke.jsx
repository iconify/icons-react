import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pblb92rhk.css';
import '../../css/u/ubqsawvge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pblb92rhk"/><path class="ubqsawvge"/>`,
		"fallback": "pikaicons:keyboard-wireless-duo-stroke",
	});
}

export default Component;
