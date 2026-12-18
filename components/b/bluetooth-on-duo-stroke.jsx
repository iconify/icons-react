import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jxxussbdq.css';
import '../../css/m/m-ju5__ft.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jxxussbdq"/><path class="m-ju5__ft"/>`,
		"fallback": "pikaicons:bluetooth-on-duo-stroke",
	});
}

export default Component;
