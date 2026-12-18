import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cyhcw6bbh.css';
import '../../css/y/y5wxwdbjv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cyhcw6bbh"/><path class="y5wxwdbjv"/>`,
		"fallback": "pikaicons:building-apartment-two-duo-stroke",
	});
}

export default Component;
