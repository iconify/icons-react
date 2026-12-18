import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wsa71fjwp.css';
import '../../css/u/utph9bc6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wsa71fjwp"/><path class="utph9bc6y"/>`,
		"fallback": "pikaicons:cctv-solid",
	});
}

export default Component;
