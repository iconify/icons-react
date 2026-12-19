import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/we0uz8dvb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="we0uz8dvb"/>`,
		"fallback": "fmicon:heart-circle-bold",
	});
}

export default Component;
