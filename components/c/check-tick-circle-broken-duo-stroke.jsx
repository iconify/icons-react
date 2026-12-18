import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p09qbkggp.css';
import '../../css/q/qu7n0xkar.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p09qbkggp"/><path class="qu7n0xkar"/>`,
		"fallback": "pikaicons:check-tick-circle-broken-duo-stroke",
	});
}

export default Component;
