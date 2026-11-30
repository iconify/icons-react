import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/v/vajax-0mf.css';
import '../../css/t/twyusub9y.css';
import '../../css/v/vofol0ytt.css';
import '../../css/k/kyzykiukp.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGrVE2vd4G" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vajax-0mf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="twyusub9y"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vofol0ytt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kyzykiukp"/></g></mask><rect mask="url(#SVGrVE2vd4G)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:chart-bar-filled",
	});
}

export default Component;
