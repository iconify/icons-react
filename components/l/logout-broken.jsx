import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/f/fr8geoeiy.css';
import '../../css/s/sdziit2qr.css';
import '../../css/v/vf1yg8b1v.css';
import '../../css/q/q0xjutbgx.css';
import '../../css/t/tdu9hhbds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="fr8geoeiy"/><path class="sdziit2qr"/><path class="vf1yg8b1v"/><path class="q0xjutbgx"/><path class="tdu9hhbds"/></g>`,
		"fallback": "fmicon:logout-broken",
	});
}

export default Component;
