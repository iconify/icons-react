import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/h/htyh7lb_i.css';
import '../../css/t/ttiz6cfoy.css';
import '../../css/q/qz_0-39ty.css';
import '../../css/h/h_8p27d2x.css';
import '../../css/v/v8-px7bec.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="htyh7lb_i wm-shadow"/><path class="ttiz6cfoy"/><path class="qz_0-39ty"/><path class="h_8p27d2x"/><path class="v8-px7bec wm-s"/></g>`,
		"fallback": "withicons-retro:banknote-arrow-up",
	});
}

export default Component;
