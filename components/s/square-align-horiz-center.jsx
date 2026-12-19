import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/swyx5pbje.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="swyx5pbje"/>`,
		"fallback": "qingicon:square-align-horiz-center",
	});
}

export default Component;
