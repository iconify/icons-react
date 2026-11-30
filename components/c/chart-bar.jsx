import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vajax-0mf.css';
import '../../css/t/twyusub9y.css';
import '../../css/v/vofol0ytt.css';
import '../../css/k/kyzykiukp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vajax-0mf"/><path class="twyusub9y"/><path class="vofol0ytt"/><path class="kyzykiukp"/></g>`,
		"fallback": "kineticons:chart-bar",
	});
}

export default Component;
