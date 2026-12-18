import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nwxn9x1yv.css';
import '../../css/y/yas3cjbhw.css';
import '../../css/c/ccgig7b-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nwxn9x1yv"/><path class="yas3cjbhw"/><path class="ccgig7b-m"/>`,
		"fallback": "pikaicons:tv-duo-stroke",
	});
}

export default Component;
