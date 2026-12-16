import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/eiuqlcbfz.css';
import '../../css/f/fvhuhacko.css';
import '../../css/s/sksnpbc_v.css';
import '../../css/d/dhr4xfzjm.css';
import '../../css/y/y53-5oyfj.css';
import '../../css/j/jahft3apr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="eiuqlcbfz wm-shadow"/><path class="fvhuhacko"/><path class="sksnpbc_v"/><path class="dhr4xfzjm"/><path class="y53-5oyfj"/><path class="jahft3apr wm-s"/></g>`,
		"fallback": "withicons-retro:hospital-bed",
	});
}

export default Component;
