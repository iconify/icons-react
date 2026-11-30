import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/jl6z83j5x.css';
import '../../css/f/fxwrtzuep.css';
import '../../css/g/gjab3kbge.css';
import '../../css/u/uc661cbro.css';
import '../../css/a/a8ibb0bcy.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG3ro7GeFw" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jl6z83j5x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fxwrtzuep"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gjab3kbge"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uc661cbro"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a8ibb0bcy"/></g></mask><rect mask="url(#SVG3ro7GeFw)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:arrow-down-1-0-filled",
	});
}

export default Component;
