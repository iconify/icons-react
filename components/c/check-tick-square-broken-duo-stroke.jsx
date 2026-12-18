import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lsov6efze.css';
import '../../css/q/qu7n0xkar.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lsov6efze"/><path class="qu7n0xkar"/>`,
		"fallback": "pikaicons:check-tick-square-broken-duo-stroke",
	});
}

export default Component;
