import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uov59hb0c.css';
import '../../css/g/gnwm0cbwn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uov59hb0c"/><path class="gnwm0cbwn"/>`,
		"fallback": "pikaicons:crown-winner-king-duo-stroke",
	});
}

export default Component;
