import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i0al-jkdk.css';
import '../../css/d/dwfno0btt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i0al-jkdk"/><path class="dwfno0btt"/>`,
		"fallback": "pikaicons:airplane-duo-stroke",
	});
}

export default Component;
