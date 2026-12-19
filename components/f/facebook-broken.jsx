import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/i/ip8bhb4cd.css';
import '../../css/k/k52-jtbpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="ip8bhb4cd"/><path class="k52-jtbpy"/></g>`,
		"fallback": "fmicon:facebook-broken",
	});
}

export default Component;
