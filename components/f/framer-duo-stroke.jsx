import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ye0u2pleo.css';
import '../../css/s/sj_e1kbmy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ye0u2pleo"/><path class="sj_e1kbmy"/>`,
		"fallback": "pikaicons:framer-duo-stroke",
	});
}

export default Component;
