import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qwbqbhfpo.css';
import '../../css/w/wga0aktzd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qwbqbhfpo"/><path class="wga0aktzd"/>`,
		"fallback": "pikaicons:video-call-duo-solid",
	});
}

export default Component;
