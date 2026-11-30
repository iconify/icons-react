import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/f/fucz2bjlj.css';
import '../../css/f/fdg3ugbpt.css';
import '../../css/d/d5t4g0b0x.css';
import '../../css/h/h7i_lgrlt.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGTKUhde0V" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fucz2bjlj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fdg3ugbpt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d5t4g0b0x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h7i_lgrlt"/></g></mask><rect mask="url(#SVGTKUhde0V)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:scale-3d-filled",
	});
}

export default Component;
