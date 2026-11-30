import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fs0rb2xpp.css';
import '../../css/m/m3w7v2uro.css';
import '../../css/t/t2619b-rr.css';
import '../../css/n/nse0y3bga.css';
import '../../css/h/hyu-hdc8m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fs0rb2xpp"/><path class="m3w7v2uro"/><path class="t2619b-rr"/><path class="nse0y3bga"/><path class="hyu-hdc8m"/></g>`,
		"fallback": "kineticons:land-plot-duotone",
	});
}

export default Component;
