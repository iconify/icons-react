import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/jl6z83j5x.css';
import '../../css/f/fxwrtzuep.css';
import '../../css/f/fp_ddcd-s.css';
import '../../css/e/ebqdv0b7e.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGalo4Jb0e" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jl6z83j5x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fxwrtzuep"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fp_ddcd-s"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ebqdv0b7e"/></g></mask><rect mask="url(#SVGalo4Jb0e)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:arrow-down-up-filled",
	});
}

export default Component;
